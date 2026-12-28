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
    bvOsRespond(200, ['availability' => null]);
}

$result = bvOsProxy('GET');
$availability = $result['availability'] ?? null;
if (
    !is_array($availability) ||
    !is_bool($availability['isAvailable'] ?? null) ||
    !is_string($availability['nextWindowText'] ?? null) ||
    !is_numeric($availability['freeSlots'] ?? null)
) {
    bvOsRespond(200, ['availability' => null]);
}

bvOsRespond(200, [
    'availability' => [
        'isAvailable' => $availability['isAvailable'],
        'nextWindowText' => $availability['nextWindowText'],
        'freeSlots' => max(0, (int) $availability['freeSlots']),
    ],
]);
