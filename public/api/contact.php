<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, max-age=0');

function respond(int $status, array $payload): never
{
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function textLength(string $value): int
{
    if (function_exists('mb_strlen')) {
        return mb_strlen($value, 'UTF-8');
    }
    $count = preg_match_all('/./us', $value);
    return $count === false ? strlen($value) : $count;
}

function checkRateLimit(string $ip): bool
{
    $file = sys_get_temp_dir() . '/developer-portfolio-contact-' . hash('sha256', $ip);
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

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    respond(405, ['success' => false, 'error' => 'method_not_allowed']);
}

$host = strtolower((string) ($_SERVER['HTTP_HOST'] ?? ''));
$origin = (string) ($_SERVER['HTTP_ORIGIN'] ?? '');
if ($origin !== '') {
    $originHost = strtolower((string) parse_url($origin, PHP_URL_HOST));
    if ($originHost === '' || $host === '' || $originHost !== explode(':', $host)[0]) {
        respond(403, ['success' => false, 'error' => 'origin_not_allowed']);
    }
}

$contentLength = (int) ($_SERVER['CONTENT_LENGTH'] ?? 0);
if ($contentLength > 12000) {
    respond(413, ['success' => false, 'error' => 'request_too_large']);
}

$contentType = strtolower((string) ($_SERVER['CONTENT_TYPE'] ?? ''));
if (!str_starts_with($contentType, 'application/json')) {
    respond(415, ['success' => false, 'error' => 'json_required']);
}

$rawBody = file_get_contents('php://input');
if ($rawBody === false || strlen($rawBody) > 12000) {
    respond(413, ['success' => false, 'error' => 'request_too_large']);
}
$input = json_decode($rawBody === false ? '' : $rawBody, true);
if (!is_array($input)) {
    respond(400, ['success' => false, 'error' => 'invalid_request']);
}

if (trim((string) ($input['botcheck'] ?? '')) !== '') {
    respond(200, ['success' => true]);
}

$name = trim((string) ($input['name'] ?? ''));
$contact = trim((string) ($input['contact'] ?? ''));
$method = (string) ($input['preferredMethod'] ?? '');
$message = trim((string) ($input['message'] ?? ''));
$consent = ($input['privacyConsent'] ?? false) === true;
$allowedMethods = ['telegram', 'whatsapp', 'call'];

if (
    textLength($name) < 2 || textLength($name) > 80 ||
    textLength($contact) < 3 || textLength($contact) > 120 ||
    textLength($message) < 10 || textLength($message) > 500 ||
    !in_array($method, $allowedMethods, true) ||
    !$consent
) {
    respond(422, ['success' => false, 'error' => 'invalid_form']);
}

$config = [];
$configPath = __DIR__ . '/config.php';
if (is_file($configPath)) {
    $loadedConfig = require $configPath;
    if (is_array($loadedConfig)) {
        $config = $loadedConfig;
    }
}

$botToken = trim((string) (getenv('TELEGRAM_BOT_TOKEN') ?: ($config['telegram_bot_token'] ?? '')));
$chatId = trim((string) (getenv('TELEGRAM_CHAT_ID') ?: ($config['telegram_chat_id'] ?? '')));
if ($botToken === '' || $chatId === '') {
    respond(503, ['success' => false, 'error' => 'notifications_not_configured']);
}

$ip = (string) ($_SERVER['REMOTE_ADDR'] ?? 'unknown');
if (!checkRateLimit($ip)) {
    respond(429, ['success' => false, 'error' => 'rate_limit']);
}

$methodLabels = [
    'telegram' => 'Telegram',
    'whatsapp' => 'WhatsApp',
    'call' => 'Звонок',
];
$telegramText = implode("\n", [
    'Новая заявка с developer-omsk.ru',
    'Имя: ' . $name,
    'Контакт: ' . $contact,
    'Предпочтительный способ: ' . $methodLabels[$method],
    '',
    'Сообщение:',
    $message,
]);

if (!function_exists('curl_init')) {
    respond(503, ['success' => false, 'error' => 'delivery_unavailable']);
}

$curl = curl_init('https://api.telegram.org/bot' . $botToken . '/sendMessage');
if ($curl === false) {
    respond(503, ['success' => false, 'error' => 'delivery_unavailable']);
}

curl_setopt_array($curl, [
    CURLOPT_POST => true,
    CURLOPT_POSTFIELDS => http_build_query(['chat_id' => $chatId, 'text' => $telegramText]),
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_CONNECTTIMEOUT => 5,
    CURLOPT_TIMEOUT => 12,
    CURLOPT_SSL_VERIFYPEER => true,
    CURLOPT_SSL_VERIFYHOST => 2,
]);
$responseBody = curl_exec($curl);
$httpStatus = (int) curl_getinfo($curl, CURLINFO_RESPONSE_CODE);
$curlFailed = $responseBody === false;
curl_close($curl);

$telegramResponse = is_string($responseBody) ? json_decode($responseBody, true) : null;
if ($curlFailed || $httpStatus < 200 || $httpStatus >= 300 || !is_array($telegramResponse) || ($telegramResponse['ok'] ?? false) !== true) {
    respond(502, ['success' => false, 'error' => 'delivery_failed']);
}

respond(200, ['success' => true]);
