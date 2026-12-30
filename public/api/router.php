<?php
declare(strict_types=1);

$requestPath = parse_url((string) ($_SERVER['REQUEST_URI'] ?? '/'), PHP_URL_PATH);
$path = is_string($requestPath) ? $requestPath : '/';
$path = preg_replace('#^/developer-portfolio(?=/|$)#', '', $path) ?? $path;

if ($path === '/api/lead-rate-limit.php') {
    http_response_code(404);
    exit;
}

if ($path === '/api/send-lead' || $path === '/api/contact.php') {
    require __DIR__ . '/send-lead.php';
}

if ($path === '/api/bv-os-showcase.php') {
    require __DIR__ . '/bv-os-showcase.php';
}

if ($path === '/api/telemetry/report') {
    require __DIR__ . '/bv-os-telemetry.php';
}

if ($path === '/api/bv-os-lead.php') {
    require __DIR__ . '/bv-os-lead.php';
}

if ($path === '/api/contact-status.php') {
    require __DIR__ . '/contact-status.php';
}

if (preg_match('#^/api/lead-status/([^/]+)/?$#D', $path, $matches) === 1) {
    $_GET['code'] = rawurldecode($matches[1]);
    require __DIR__ . '/lead-status.php';
}

return false;
