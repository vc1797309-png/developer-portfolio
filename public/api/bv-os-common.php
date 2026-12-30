<?php
declare(strict_types=1);

function bvOsRespond(int $status, array $payload): never
{
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function bvOsConfig(): array
{
    $configPath = __DIR__ . '/bv-os-config.php';
    if (!is_file($configPath)) {
        return [];
    }
    $config = require $configPath;
    return is_array($config) ? $config : [];
}

function bvOsSetting(string $environmentKey, string $configKey): string
{
    $environmentValue = getenv($environmentKey);
    if (is_string($environmentValue) && trim($environmentValue) !== '') {
        return trim($environmentValue);
    }
    return trim((string) (bvOsConfig()[$configKey] ?? ''));
}

function bvOsApiKey(): string
{
    $key = bvOsSetting('BV_OS_API_KEY', 'api_key');
    if ($key !== '') {
        return $key;
    }
    $viteNamedSecret = getenv('VITE_CRM_WEBHOOK_KEY');
    return is_string($viteNamedSecret) ? trim($viteNamedSecret) : '';
}

function bvOsApiBaseUrl(): string
{
    $baseUrl = bvOsSetting('BV_OS_API_BASE_URL', 'api_base_url');
    if ($baseUrl === '') {
        $viteNamedUrl = getenv('VITE_CRM_API_URL');
        $baseUrl = is_string($viteNamedUrl) ? trim($viteNamedUrl) : '';
    }
    $parts = parse_url($baseUrl);
    if (
        !filter_var($baseUrl, FILTER_VALIDATE_URL) ||
        !is_array($parts) ||
        strtolower((string) ($parts['scheme'] ?? '')) !== 'https' ||
        empty($parts['host']) ||
        isset($parts['user']) ||
        isset($parts['pass']) ||
        isset($parts['query']) ||
        isset($parts['fragment'])
    ) {
        return '';
    }
    $path = rtrim((string) ($parts['path'] ?? ''), '/');
    $normalized = rtrim($baseUrl, '/');
    if (preg_match('#(?:^|/)api$#i', $path) !== 1) {
        $normalized .= '/api';
    }
    return $normalized;
}

function bvOsIsConfigured(): bool
{
    return bvOsApiKey() !== '' && bvOsApiBaseUrl() !== '';
}

function bvOsNormalizeProjectStatuses(array $response): array
{
    $projects = $response['projects'] ?? $response['demos'] ?? $response['showcase'] ?? [];
    if (!is_array($projects)) {
        return [];
    }
    $statuses = [];
    foreach ($projects as $key => $project) {
        if (is_string($key) && is_numeric($project)) {
            $statuses[trim($key)] = (int) $project;
            continue;
        }
        if (!is_array($project)) {
            continue;
        }
        $identifier = '';
        foreach (['slug', 'id', 'projectId', 'demoId', 'project', 'title', 'name'] as $field) {
            if (is_string($project[$field] ?? null) && trim($project[$field]) !== '') {
                $identifier = trim($project[$field]);
                break;
            }
        }
        if ($identifier === '' && is_string($key)) {
            $identifier = trim($key);
        }
        $status = $project['status'] ?? $project['httpStatus'] ?? $project['statusCode'] ?? null;
        if ($identifier !== '' && is_numeric($status)) {
            $statuses[$identifier] = (int) $status;
        }
    }
    return $statuses;
}

function bvOsProxy(string $method, ?array $payload = null): ?array
{
    $baseUrl = bvOsApiBaseUrl();
    $apiKey = bvOsApiKey();
    if (!function_exists('curl_init') || $baseUrl === '' || $apiKey === '') {
        return null;
    }

    $url = $baseUrl . ($method === 'GET' ? '/public/showcase' : '/integrations/website-lead');
    $curl = curl_init($url);
    if ($curl === false) {
        return null;
    }

    $headers = ['Accept: application/json', 'x-api-key: ' . $apiKey];
    $accessToken = bvOsSetting('BV_OS_REPLIT_ACCESS_TOKEN', 'replit_access_token');
    if ($accessToken !== '') {
        $headers[] = 'Authorization: Bearer ' . $accessToken;
    }
    $options = [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CONNECTTIMEOUT => $method === 'GET' ? 1 : 2,
        CURLOPT_TIMEOUT => $method === 'GET' ? 3 : 6,
        CURLOPT_SSL_VERIFYPEER => true,
        CURLOPT_SSL_VERIFYHOST => 2,
        CURLOPT_HTTPHEADER => $headers,
    ];
    if ($method === 'POST') {
        $options[CURLOPT_POST] = true;
        $options[CURLOPT_POSTFIELDS] = json_encode($payload ?? [], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
        $options[CURLOPT_HTTPHEADER][] = 'Content-Type: application/json';
    }
    curl_setopt_array($curl, $options);
    $body = curl_exec($curl);
    $status = (int) curl_getinfo($curl, CURLINFO_RESPONSE_CODE);
    $failed = $body === false;
    curl_close($curl);

    $decoded = is_string($body) ? json_decode($body, true) : null;
    if ($failed || $status < 200 || $status >= 300 || !is_array($decoded)) {
        error_log('[developer-portfolio] BV OS request failed; primary lead delivery is unaffected.');
        return null;
    }
    return $decoded;
}

function bvOsTelemetryKey(): string
{
    $key = bvOsSetting('BV_OS_TELEMETRY_KEY', 'telemetry_key');
    if ($key !== '') {
        return $key;
    }
    $viteNamedSecret = getenv('VITE_TELEMETRY_KEY');
    return is_string($viteNamedSecret) ? trim($viteNamedSecret) : '';
}

function bvOsTelemetryProxy(array $payload): bool
{
    $baseUrl = bvOsApiBaseUrl();
    $telemetryKey = bvOsTelemetryKey();
    if (!function_exists('curl_init') || $baseUrl === '' || $telemetryKey === '') {
        return false;
    }

    $curl = curl_init($baseUrl . '/telemetry/report');
    if ($curl === false) {
        return false;
    }
    curl_setopt_array($curl, [
        CURLOPT_POST => true,
        CURLOPT_POSTFIELDS => json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CONNECTTIMEOUT => 1,
        CURLOPT_TIMEOUT => 3,
        CURLOPT_SSL_VERIFYPEER => true,
        CURLOPT_SSL_VERIFYHOST => 2,
        CURLOPT_HTTPHEADER => [
            'Accept: application/json',
            'Content-Type: application/json',
            'x-telemetry-key: ' . $telemetryKey,
        ],
    ]);
    $body = curl_exec($curl);
    $status = (int) curl_getinfo($curl, CURLINFO_RESPONSE_CODE);
    curl_close($curl);
    if ($body === false || $status < 200 || $status >= 300) {
        error_log('[developer-portfolio] BV OS telemetry delivery failed.');
        return false;
    }
    return true;
}

function bvOsSendTelemetryTelegram(string $event, string $endpoint): void
{
    $configPath = __DIR__ . '/config.php';
    $config = [];
    if (is_file($configPath)) {
        $loaded = require $configPath;
        if (is_array($loaded)) {
            $config = $loaded;
        }
    }
    $read = static function (string $environmentKey, string $configKey) use ($config): string {
        $environmentValue = getenv($environmentKey);
        if (is_string($environmentValue) && trim($environmentValue) !== '') {
            return trim($environmentValue);
        }
        return trim((string) ($config[$configKey] ?? ''));
    };
    $token = $read('TELEGRAM_BOT_TOKEN', 'telegram_bot_token');
    $chatId = $read('TELEGRAM_CHAT_ID', 'telegram_chat_id');
    if (!function_exists('curl_init') || $token === '' || $chatId === '') {
        return;
    }
    $curl = curl_init('https://api.telegram.org/bot' . rawurlencode($token) . '/sendMessage');
    if ($curl === false) {
        return;
    }
    curl_setopt_array($curl, [
        CURLOPT_POST => true,
        CURLOPT_POSTFIELDS => http_build_query([
            'chat_id' => $chatId,
            'text' => '[developer-omsk.ru] BV OS API issue: ' . $event . ' (' . $endpoint . ')',
        ]),
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CONNECTTIMEOUT_MS => 600,
        CURLOPT_TIMEOUT_MS => 1200,
        CURLOPT_NOSIGNAL => true,
        CURLOPT_SSL_VERIFYPEER => true,
        CURLOPT_SSL_VERIFYHOST => 2,
    ]);
    $body = curl_exec($curl);
    $status = (int) curl_getinfo($curl, CURLINFO_RESPONSE_CODE);
    curl_close($curl);
    if ($body === false || $status < 200 || $status >= 300) {
        error_log('[developer-portfolio] Optional Telegram telemetry notification failed.');
    }
}
