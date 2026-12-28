<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, max-age=0');
header('X-Content-Type-Options: nosniff');

function bvOsRespond(int $status, array $payload): never
{
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function bvOsCheckOrigin(): void
{
    $origin = (string) ($_SERVER['HTTP_ORIGIN'] ?? '');
    if ($origin === '') {
        return;
    }

    $originHost = strtolower((string) parse_url($origin, PHP_URL_HOST));
    $requestHost = strtolower((string) parse_url('https://' . ($_SERVER['HTTP_HOST'] ?? ''), PHP_URL_HOST));
    if ($originHost === '' || $requestHost === '' || $originHost !== $requestHost) {
        bvOsRespond(403, ['ok' => false, 'error' => 'origin_not_allowed']);
    }
}

function bvOsRateLimit(string $ip): bool
{
    $file = sys_get_temp_dir() . '/developer-portfolio-bv-os-' . hash('sha256', $ip);
    $handle = @fopen($file, 'c+');
    if ($handle === false || !flock($handle, LOCK_EX)) {
        if (is_resource($handle)) {
            fclose($handle);
        }
        return false;
    }

    $now = time();
    $stored = stream_get_contents($handle);
    $timestamps = json_decode($stored === false ? '' : $stored, true);
    $timestamps = is_array($timestamps)
        ? array_values(array_filter($timestamps, static fn ($time): bool => is_int($time) && $time > $now - 900))
        : [];
    if (count($timestamps) >= 5) {
        flock($handle, LOCK_UN);
        fclose($handle);
        return false;
    }

    $timestamps[] = $now;
    rewind($handle);
    ftruncate($handle, 0);
    fwrite($handle, json_encode($timestamps));
    fflush($handle);
    @chmod($file, 0600);
    flock($handle, LOCK_UN);
    fclose($handle);
    return true;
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

function bvOsApiKey(): string
{
    $key = trim((string) getenv('BV_OS_API_KEY'));
    if ($key !== '') {
        return $key;
    }

    return trim((string) (bvOsConfig()['api_key'] ?? ''));
}

function bvOsApiBaseUrl(): string
{
    $baseUrl = trim((string) getenv('BV_OS_API_BASE_URL'));
    if ($baseUrl === '') {
        $baseUrl = trim((string) (bvOsConfig()['api_base_url'] ?? ''));
    }
    if ($baseUrl === '') {
        $baseUrl = 'https://212-233-79-211.sslip.io/bv-os/api';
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

    return rtrim($baseUrl, '/');
}

function bvOsReplitAccessToken(): string
{
    return trim((string) getenv('BV_OS_REPLIT_ACCESS_TOKEN'));
}

function bvOsProxy(string $method, ?array $payload = null): array
{
    if (!function_exists('curl_init')) {
        bvOsRespond(503, ['ok' => false, 'error' => 'delivery_unavailable']);
    }

    $baseUrl = bvOsApiBaseUrl();
    if ($baseUrl === '' || bvOsApiKey() === '') {
        bvOsRespond(503, ['ok' => false, 'error' => 'crm_not_configured']);
    }
    $url = $baseUrl . ($method === 'GET'
        ? '/public/showcase'
        : '/integrations/website-lead');
    $curl = curl_init($url);
    if ($curl === false) {
        bvOsRespond(503, ['ok' => false, 'error' => 'delivery_unavailable']);
    }

    $headers = ['Accept: application/json', 'x-api-key: ' . bvOsApiKey()];
    $externalAccessToken = bvOsReplitAccessToken();
    if ($externalAccessToken !== '') {
        $headers[] = 'Authorization: Bearer ' . $externalAccessToken;
    }
    $options = [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CONNECTTIMEOUT => 5,
        CURLOPT_TIMEOUT => 12,
        CURLOPT_SSL_VERIFYPEER => true,
        CURLOPT_SSL_VERIFYHOST => 2,
        CURLOPT_HTTPHEADER => $headers,
    ];
    if ($method === 'POST') {
        $options[CURLOPT_POST] = true;
        $options[CURLOPT_POSTFIELDS] = json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
        $options[CURLOPT_HTTPHEADER][] = 'Content-Type: application/json';
    }
    curl_setopt_array($curl, $options);
    $body = curl_exec($curl);
    $status = (int) curl_getinfo($curl, CURLINFO_RESPONSE_CODE);
    $failed = $body === false;
    curl_close($curl);

    $decoded = is_string($body) ? json_decode($body, true) : null;
    if ($failed || $status < 200 || $status >= 300 || !is_array($decoded)) {
        bvOsRespond(502, ['ok' => false, 'error' => 'crm_unavailable']);
    }
    return $decoded;
}
