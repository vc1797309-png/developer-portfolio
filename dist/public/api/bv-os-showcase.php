<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, max-age=0');
header('X-Content-Type-Options: nosniff');
require __DIR__ . '/bv-os-common.php';

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'GET') {
    bvOsRespond(405, ['ok' => false, 'error' => 'method_not_allowed']);
}
if (!bvOsIsConfigured()) {
    bvOsRespond(200, [
        'availability' => null,
        'projectStatuses' => (object) [],
        'configured' => false,
        'apiOk' => true,
    ]);
}

$result = bvOsProxy('GET');
$payload = is_array($result['data'] ?? null) ? $result['data'] : $result;
if (
    is_array($payload['showcase'] ?? null) &&
    (isset($payload['showcase']['availability']) || isset($payload['showcase']['projects']))
) {
    $payload = $payload['showcase'];
}
$projectStatuses = is_array($payload) ? bvOsNormalizeProjectStatuses($payload) : [];
$availability = is_array($payload['availability'] ?? null)
    ? $payload['availability']
    : $payload;
if (
    !is_array($payload) ||
    !is_array($availability) ||
    !is_numeric($availability['freeSlots'] ?? null)
) {
    bvOsRespond(200, [
        'availability' => null,
        'projectStatuses' => $projectStatuses,
        'configured' => true,
        'apiOk' => false,
    ]);
}
$freeSlots = max(0, (int) $availability['freeSlots']);
$isAvailable = is_bool($availability['isAvailable'] ?? null)
    ? $availability['isAvailable']
    : $freeSlots > 0;
$nextWindowText = is_string($availability['nextWindowText'] ?? null)
    ? trim($availability['nextWindowText'])
    : '';

bvOsRespond(200, [
    'availability' => [
        'isAvailable' => $isAvailable,
        'nextWindowText' => $nextWindowText,
        'freeSlots' => $freeSlots,
    ],
    'projectStatuses' => $projectStatuses,
    'configured' => true,
    'apiOk' => true,
]);
