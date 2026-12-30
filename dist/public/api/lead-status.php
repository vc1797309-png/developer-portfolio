<?php
declare(strict_types=1);

require_once __DIR__ . '/bv-os-common.php';
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, max-age=0');

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'GET') {
    bvOsRespond(405, ['success' => false, 'error' => 'method_not_allowed']);
}

$code = strtoupper(ltrim(trim((string) ($_GET['code'] ?? '')), '#'));
if (preg_match('/^OMSK-[A-Z0-9][A-Z0-9-]{3,31}$/D', $code) !== 1) {
    bvOsRespond(400, ['success' => false, 'error' => 'invalid_lead_code']);
}

$baseUrl = bvOsApiBaseUrl();
$apiKey = bvOsApiKey();
if (!function_exists('curl_init') || $baseUrl === '' || $apiKey === '') {
    bvOsRespond(503, ['success' => false, 'error' => 'status_service_unavailable']);
}

$curl = curl_init($baseUrl . '/public/lead-status/' . rawurlencode($code));
if ($curl === false) {
    bvOsRespond(503, ['success' => false, 'error' => 'status_service_unavailable']);
}

$headers = ['Accept: application/json', 'x-api-key: ' . $apiKey];
$accessToken = bvOsSetting('BV_OS_REPLIT_ACCESS_TOKEN', 'replit_access_token');
if ($accessToken !== '') {
    $headers[] = 'Authorization: Bearer ' . $accessToken;
}
curl_setopt_array($curl, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_CONNECTTIMEOUT => 2,
    CURLOPT_TIMEOUT => 5,
    CURLOPT_SSL_VERIFYPEER => true,
    CURLOPT_SSL_VERIFYHOST => 2,
    CURLOPT_HTTPHEADER => $headers,
]);
$body = curl_exec($curl);
$remoteStatus = (int) curl_getinfo($curl, CURLINFO_RESPONSE_CODE);
$failed = $body === false;
curl_close($curl);

if ($remoteStatus === 404) {
    bvOsRespond(404, ['success' => false, 'error' => 'lead_not_found']);
}
if ($failed || $remoteStatus < 200 || $remoteStatus >= 300) {
    error_log('[developer-portfolio] BV OS lead status lookup failed.');
    bvOsRespond($remoteStatus === 429 ? 429 : 503, [
        'success' => false,
        'error' => $remoteStatus === 429 ? 'status_rate_limited' : 'status_service_unavailable',
    ]);
}

$payload = is_string($body) ? json_decode($body, true) : null;
if (!is_array($payload)) {
    error_log('[developer-portfolio] BV OS status endpoint returned a non-JSON response.');
    bvOsRespond(502, ['success' => false, 'error' => 'invalid_status_response']);
}
if (($payload['success'] ?? true) === false) {
    $errorCode = $payload['error'] ?? $payload['code'] ?? null;
    $safeErrorCode = is_string($errorCode) && preg_match('/^[a-z0-9_-]{1,64}$/i', $errorCode) === 1
        ? strtolower($errorCode)
        : 'unavailable';
    error_log('[developer-portfolio] BV OS status endpoint returned success=false; code=' . $safeErrorCode);
    bvOsRespond(502, ['success' => false, 'error' => 'invalid_status_response']);
}
$data = is_array($payload['data'] ?? null) ? $payload['data'] : [];
$lead = is_array($payload['lead'] ?? null) ? $payload['lead'] : [];
$nestedLead = is_array($data['lead'] ?? null) ? $data['lead'] : [];
$status = $payload['status'] ?? $payload['stage'] ?? $lead['status'] ?? $data['status'] ?? $nestedLead['status'] ?? null;
if (is_array($status)) {
    $status = $status['code'] ?? $status['key'] ?? $status['slug'] ?? $status['value'] ?? $status['name'] ?? null;
}
if (!is_string($status) && !is_int($status)) {
    $topLevelKeys = implode(',', array_map('strval', array_slice(array_keys($payload), 0, 20)));
    $dataKeys = implode(',', array_map('strval', array_slice(array_keys($data), 0, 20)));
    error_log('[developer-portfolio] BV OS status response has no recognized status field; top=' . $topLevelKeys . '; data=' . $dataKeys);
    bvOsRespond(502, ['success' => false, 'error' => 'invalid_status_response']);
}

bvOsRespond(200, ['success' => true, 'code' => $code, 'status' => (string) $status]);
