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
    return bvOsSetting('BV_OS_API_KEY', 'api_key');
}

function bvOsApiBaseUrl(): string
{
    $baseUrl = bvOsSetting('BV_OS_API_BASE_URL', 'api_base_url');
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
    return rtrim($baseUrl, '/');
}

function bvOsIsConfigured(): bool
{
    return bvOsApiKey() !== '' && bvOsApiBaseUrl() !== '';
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
        CURLOPT_CONNECTTIMEOUT => 2,
        CURLOPT_TIMEOUT => 6,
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
