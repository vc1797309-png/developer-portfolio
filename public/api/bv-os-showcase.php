<?php
declare(strict_types=1);

require __DIR__ . '/bv-os-common.php';

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'GET') {
    bvOsRespond(405, ['ok' => false, 'error' => 'method_not_allowed']);
}

if (bvOsApiKey() === '') {
    bvOsRespond(503, ['ok' => false, 'error' => 'crm_not_configured']);
}

$result = bvOsProxy('GET');
$availability = $result['availability'] ?? null;
if (
    !is_array($availability) ||
    !is_bool($availability['isAvailable'] ?? null) ||
    !is_string($availability['nextWindowText'] ?? null) ||
    !is_numeric($availability['freeSlots'] ?? null)
) {
    bvOsRespond(502, ['ok' => false, 'error' => 'crm_invalid_response']);
}

bvOsRespond(200, [
    'availability' => [
        'isAvailable' => $availability['isAvailable'],
        'nextWindowText' => $availability['nextWindowText'],
        'freeSlots' => (int) $availability['freeSlots'],
    ],
]);
