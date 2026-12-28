<?php
declare(strict_types=1);

require __DIR__ . '/bv-os-common.php';

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    bvOsRespond(405, ['ok' => false, 'error' => 'method_not_allowed']);
}
bvOsCheckOrigin();

$length = (int) ($_SERVER['CONTENT_LENGTH'] ?? 0);
if ($length > 16000) {
    bvOsRespond(413, ['ok' => false, 'error' => 'request_too_large']);
}
if (!str_starts_with(strtolower((string) ($_SERVER['CONTENT_TYPE'] ?? '')), 'application/json')) {
    bvOsRespond(415, ['ok' => false, 'error' => 'json_required']);
}
$rawBody = file_get_contents('php://input');
if ($rawBody === false || strlen($rawBody) > 16000) {
    bvOsRespond(413, ['ok' => false, 'error' => 'request_too_large']);
}
$input = json_decode($rawBody, true);
if (!is_array($input)) {
    bvOsRespond(400, ['ok' => false, 'error' => 'invalid_request']);
}

if (trim((string) ($input['website_url'] ?? '')) !== '') {
    bvOsRespond(400, ['ok' => false, 'error' => 'invalid_request']);
}
if (bvOsApiKey() === '') {
    bvOsRespond(503, ['ok' => false, 'error' => 'crm_not_configured']);
}
if (!bvOsRateLimit((string) ($_SERVER['REMOTE_ADDR'] ?? 'unknown'))) {
    bvOsRespond(429, ['ok' => false, 'error' => 'rate_limit']);
}

$clientName = trim((string) ($input['clientName'] ?? ''));
$contact = trim((string) ($input['contact'] ?? ''));
$message = trim((string) ($input['message'] ?? ''));
$sourceSection = trim((string) ($input['sourceSection'] ?? ''));
$preferredMessenger = (string) ($input['preferredMessenger'] ?? '');
$allowedMessengers = ['telegram', 'max', 'whatsapp', 'phone'];
$calculatorData = $input['calculatorData'] ?? null;
$selectedProjectName = trim((string) ($input['selectedProjectName'] ?? ''));

if (
    strlen($clientName) < 2 || strlen($clientName) > 160 ||
    strlen($contact) < 3 || strlen($contact) > 160 ||
    strlen($message) < 3 || strlen($message) > 5000 ||
    strlen($sourceSection) < 2 || strlen($sourceSection) > 160 ||
    !in_array($preferredMessenger, $allowedMessengers, true) ||
    strlen($selectedProjectName) > 200 ||
    ($calculatorData !== null && !is_array($calculatorData))
) {
    bvOsRespond(422, ['ok' => false, 'error' => 'invalid_form']);
}

$utmInput = is_array($input['utm'] ?? null) ? $input['utm'] : [];
$payload = [
    'clientName' => $clientName,
    'contact' => $contact,
    'preferredMessenger' => $preferredMessenger,
    'message' => $message,
    'sourceSection' => $sourceSection,
    'selectedProjectName' => $selectedProjectName,
    'calculatorData' => $calculatorData,
    'utm' => [
        'source' => trim((string) ($utmInput['source'] ?? $utmInput['utm_source'] ?? '')),
        'medium' => trim((string) ($utmInput['medium'] ?? $utmInput['utm_medium'] ?? '')),
        'campaign' => trim((string) ($utmInput['campaign'] ?? $utmInput['utm_campaign'] ?? '')),
    ],
    'pageUrl' => (string) ($input['pageUrl'] ?? ''),
    'website_url' => '',
];
$result = bvOsProxy('POST', $payload);

if (
    ($result['ok'] ?? false) !== true ||
    (!is_string($result['leadNumber'] ?? null) && !is_int($result['leadNumber'] ?? null)) ||
    trim((string) ($result['leadNumber'] ?? '')) === '' ||
    !is_string($result['estimatedResponseTime'] ?? null) ||
    trim($result['estimatedResponseTime']) === ''
) {
    bvOsRespond(502, ['ok' => false, 'error' => 'crm_invalid_response']);
}

bvOsRespond(200, [
    'ok' => true,
    'leadNumber' => $result['leadNumber'],
    'estimatedResponseTime' => $result['estimatedResponseTime'],
]);
