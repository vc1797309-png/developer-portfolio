<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, max-age=0');
header('X-Content-Type-Options: nosniff');
require __DIR__ . '/bv-os-common.php';

function bvOsTelemetryLimit(string $ip): bool
{
    $directory = rtrim(sys_get_temp_dir(), DIRECTORY_SEPARATOR);
    $path = $directory . DIRECTORY_SEPARATOR . 'developer-portfolio-telemetry-' . hash('sha256', $ip) . '.json';
    $handle = @fopen($path, 'c+');
    if ($handle === false || !flock($handle, LOCK_EX)) {
        if (is_resource($handle)) {
            fclose($handle);
        }
        return false;
    }
    $contents = stream_get_contents($handle);
    $timestamps = is_string($contents) ? json_decode($contents, true) : null;
    $now = time();
    $recent = is_array($timestamps)
        ? array_values(array_filter($timestamps, static fn ($timestamp): bool => is_int($timestamp) && $timestamp > $now - 60))
        : [];
    $allowed = count($recent) < 5;
    if ($allowed) {
        $recent[] = $now;
        ftruncate($handle, 0);
        rewind($handle);
        fwrite($handle, json_encode($recent));
    }
    flock($handle, LOCK_UN);
    fclose($handle);
    return $allowed;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    bvOsRespond(405, ['ok' => false, 'error' => 'method_not_allowed']);
}
$origin = (string) ($_SERVER['HTTP_ORIGIN'] ?? '');
$hostHeader = strtolower((string) ($_SERVER['HTTP_HOST'] ?? ''));
if ($origin !== '') {
    $originHost = strtolower((string) parse_url($origin, PHP_URL_HOST));
    $requestHost = strtolower((string) parse_url('https://' . $hostHeader, PHP_URL_HOST));
    if ($originHost === '' || $requestHost === '' || $originHost !== $requestHost) {
        bvOsRespond(403, ['ok' => false, 'error' => 'origin_not_allowed']);
    }
}
$contentLength = (int) ($_SERVER['CONTENT_LENGTH'] ?? 0);
$contentType = strtolower((string) ($_SERVER['CONTENT_TYPE'] ?? ''));
if ($contentLength > 4000 || !str_starts_with($contentType, 'application/json')) {
    bvOsRespond($contentLength > 4000 ? 413 : 415, ['ok' => false, 'error' => 'invalid_request']);
}
$rawBody = file_get_contents('php://input');
if (!is_string($rawBody) || strlen($rawBody) > 4000) {
    bvOsRespond(413, ['ok' => false, 'error' => 'request_too_large']);
}
$input = json_decode($rawBody, true);
if (!is_array($input)) {
    bvOsRespond(400, ['ok' => false, 'error' => 'invalid_request']);
}
$event = preg_replace('/[^A-Za-z0-9_.-]/', '', (string) ($input['event'] ?? ''));
$endpoint = preg_replace('~[^A-Za-z0-9_./-]~', '', (string) ($input['endpoint'] ?? ''));
$error = preg_replace('/[^A-Za-z0-9_.-]/', '', (string) ($input['error'] ?? ''));
$status = is_numeric($input['status'] ?? null) ? (int) $input['status'] : null;
if ($event === '' || $endpoint === '' || strlen($event) > 100 || strlen($endpoint) > 160) {
    bvOsRespond(422, ['ok' => false, 'error' => 'invalid_report']);
}
if (!bvOsTelemetryLimit((string) ($_SERVER['REMOTE_ADDR'] ?? 'unknown'))) {
    bvOsRespond(429, ['ok' => false, 'error' => 'rate_limit']);
}
$pageUrl = '';
$candidate = (string) ($input['pageUrl'] ?? '');
$parts = parse_url($candidate);
$candidateHost = strtolower((string) ($parts['host'] ?? ''));
$requestHost = strtolower((string) parse_url('https://' . $hostHeader, PHP_URL_HOST));
if (
    is_array($parts) &&
    in_array(strtolower((string) ($parts['scheme'] ?? '')), ['http', 'https'], true) &&
    $candidateHost !== '' &&
    $candidateHost === $requestHost
) {
    $pageUrl = strtolower((string) $parts['scheme']) . '://' . $requestHost . (string) ($parts['path'] ?? '/');
}
$report = [
    'event' => $event,
    'endpoint' => $endpoint,
    'error' => $error,
    'status' => $status,
    'pageUrl' => $pageUrl,
    'occurredAt' => gmdate(DATE_ATOM),
];
$reported = bvOsTelemetryProxy($report);
bvOsSendTelemetryTelegram($event, $endpoint);
bvOsRespond(202, ['ok' => true, 'reported' => $reported]);
