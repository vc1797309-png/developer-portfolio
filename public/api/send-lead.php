<?php
declare(strict_types=1);

require_once __DIR__ . '/bv-os-common.php';
require_once __DIR__ . '/lead-rate-limit.php';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, max-age=0');

function respond(int $status, array $payload): never
{
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function respondSuccess(
    string $delivery,
    ?array $telegramPayload = null,
    ?string $botToken = null,
    ?string $chatId = null,
    ?array $receipt = null,
    ?array $crmReceipt = null,
    bool $legacyBvOsRequest = false,
    bool $crmFallback = false,
    string $telemetrySource = 'contact-form'
): never
{
    $response = ['success' => true, 'delivery' => $delivery, 'crmFallback' => $crmFallback];
    if ($receipt !== null) {
        $response['receipt'] = $receipt;
    }
    if ($crmReceipt !== null) {
        $response['crmReceipt'] = $crmReceipt;
    }
    $legacyReceipt = $crmReceipt ?? $receipt;
    if ($legacyBvOsRequest && $legacyReceipt !== null) {
        $response = [
            'ok' => true,
            'leadNumber' => $legacyReceipt['leadNumber'],
            'estimatedResponseTime' => $legacyReceipt['estimatedResponseTime'],
            'crmFallback' => $crmFallback,
        ];
    }
    http_response_code(200);
    echo json_encode($response, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);

    if (function_exists('fastcgi_finish_request')) {
        fastcgi_finish_request();
    } else {
        @ob_flush();
        flush();
    }

    if ($crmFallback) {
        $telemetry = [
            'event' => 'website_lead_crm_delivery_failed',
            'endpoint' => '/api/integrations/website-lead',
            'source' => preg_replace('/[^A-Za-z0-9_.-]/', '', $telemetrySource) ?: 'contact-form',
            'occurredAt' => gmdate(DATE_ATOM),
        ];
        bvOsTelemetryProxy($telemetry);
        bvOsSendTelemetryTelegram($telemetry['event'], $telemetry['endpoint']);
    }

    if ($telegramPayload !== null && $botToken !== null && $chatId !== null) {
        ignore_user_abort(true);
        sendTelegramNotification($botToken, $chatId, $telegramPayload);
    }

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

function inputText(array $input, string $key): string
{
    $value = $input[$key] ?? '';
    return is_string($value) || is_numeric($value) ? trim((string) $value) : '';
}

function normalizeCalculatorData(mixed $value): ?array
{
    if ($value === null) {
        return null;
    }
    if (!is_array($value)) {
        return null;
    }
    $projectType = trim((string) ($value['projectType'] ?? ''));
    $modules = $value['modules'] ?? [];
    $materialsOption = trim((string) ($value['materialsOption'] ?? ''));
    $price = $value['estimatedPrice'] ?? null;
    $days = $value['estimatedDays'] ?? null;
    if (
        $projectType === '' || textLength($projectType) > 120 ||
        !is_array($modules) || count($modules) > 20 ||
        textLength($materialsOption) > 240 ||
        !is_numeric($price) || (float) $price < 0 || (float) $price > 1000000000 ||
        !is_numeric($days) || (int) $days < 0 || (int) $days > 500
    ) {
        return null;
    }
    $cleanModules = [];
    foreach ($modules as $module) {
        if (!is_string($module) || textLength($module) > 240) {
            return null;
        }
        $cleanModules[] = trim($module);
    }
    return [
        'projectType' => $projectType,
        'modules' => $cleanModules,
        'materialsOption' => $materialsOption,
        'estimatedPrice' => (float) $price,
        'estimatedDays' => (int) $days,
    ];
}

function normalizeViewedDemos(mixed $value): array
{
    if (!is_array($value)) {
        return [];
    }
    $names = [];
    $seen = [];
    foreach ($value as $item) {
        if (!is_string($item)) {
            continue;
        }
        $name = trim(preg_replace('/[\r\n\t]+/u', ' ', $item) ?? '');
        if ($name === '' || textLength($name) > 120) {
            continue;
        }
        $key = function_exists('mb_strtolower')
            ? mb_strtolower($name, 'UTF-8')
            : strtolower($name);
        if (isset($seen[$key])) {
            continue;
        }
        $seen[$key] = true;
        $names[] = $name;
        if (count($names) >= 30) {
            break;
        }
    }
    return $names;
}

function safePageUrl(string $candidate, string $hostHeader): string
{
    $parts = parse_url($candidate);
    if (!is_array($parts)) {
        return '';
    }
    $candidateHost = strtolower((string) ($parts['host'] ?? ''));
    $requestHost = strtolower((string) parse_url('https://' . $hostHeader, PHP_URL_HOST));
    if (
        !in_array(strtolower((string) ($parts['scheme'] ?? '')), ['http', 'https'], true) ||
        $candidateHost === '' ||
        $candidateHost !== $requestHost
    ) {
        return '';
    }
    $scheme = strtolower((string) $parts['scheme']);
    $path = is_string($parts['path'] ?? null) ? $parts['path'] : '/';
    return $scheme . '://' . $requestHost . $path;
}

function configValue(array $config, string $environmentKey, string $configKey): string
{
    $environmentValue = getenv($environmentKey);
    if (is_string($environmentValue) && trim($environmentValue) !== '') {
        return trim($environmentValue);
    }
    return trim((string) ($config[$configKey] ?? ''));
}

function smtpReadResponse($socket, array $expectedCodes, string $stage): string
{
    $response = '';
    while (($line = fgets($socket, 2048)) !== false) {
        $response .= $line;
        if (preg_match('/^(\d{3}) /', rtrim($line, "\r\n"), $matches) === 1) {
            if (!in_array((int) $matches[1], $expectedCodes, true)) {
                throw new RuntimeException('SMTP rejected ' . $stage . ' with code ' . $matches[1] . '.');
            }
            return $response;
        }
    }
    throw new RuntimeException('SMTP connection ended during ' . $stage . '.');
}

function smtpCommand($socket, string $command, array $expectedCodes, string $stage): string
{
    if (fwrite($socket, $command . "\r\n") === false) {
        throw new RuntimeException('SMTP command failed during ' . $stage . '.');
    }
    return smtpReadResponse($socket, $expectedCodes, $stage);
}

function sendLeadEmail(array $smtp, string $recipient, array $lead): void
{
    $host = $smtp['host'];
    $port = (int) $smtp['port'];
    $username = $smtp['user'];
    $password = $smtp['pass'];
    if (!preg_match('/^[A-Za-z0-9.-]+$/', $host) || !in_array($port, [465, 587], true)) {
        throw new RuntimeException('Invalid SMTP host or port.');
    }

    $context = stream_context_create([
        'ssl' => [
            'verify_peer' => true,
            'verify_peer_name' => true,
            'peer_name' => $host,
            'SNI_enabled' => true,
        ],
    ]);
    $transport = $port === 465 ? 'ssl://' : 'tcp://';
    $socket = @stream_socket_client(
        $transport . $host . ':' . $port,
        $errorCode,
        $errorMessage,
        8,
        STREAM_CLIENT_CONNECT,
        $context
    );
    if ($socket === false) {
        throw new RuntimeException('SMTP connection could not be opened.');
    }

    stream_set_timeout($socket, 8);
    try {
        smtpReadResponse($socket, [220], 'greeting');
        $heloName = preg_replace('/[^A-Za-z0-9.-]/', '', (string) (gethostname() ?: 'developer-omsk.ru'));
        smtpCommand($socket, 'EHLO ' . ($heloName ?: 'developer-omsk.ru'), [250], 'EHLO');

        if ($port === 587) {
            smtpCommand($socket, 'STARTTLS', [220], 'STARTTLS');
            if (stream_socket_enable_crypto($socket, true, STREAM_CRYPTO_METHOD_TLS_CLIENT) !== true) {
                throw new RuntimeException('SMTP TLS negotiation failed.');
            }
            smtpCommand($socket, 'EHLO ' . ($heloName ?: 'developer-omsk.ru'), [250], 'secure EHLO');
        }

        smtpCommand($socket, 'AUTH LOGIN', [334], 'authentication');
        smtpCommand($socket, base64_encode($username), [334], 'username authentication');
        smtpCommand($socket, base64_encode($password), [235], 'password authentication');
        smtpCommand($socket, 'MAIL FROM:<' . $username . '>', [250], 'sender');
        smtpCommand($socket, 'RCPT TO:<' . $recipient . '>', [250, 251], 'recipient');
        smtpCommand($socket, 'DATA', [354], 'message start');

        $subjectText = 'Новая заявка с developer-omsk.ru';
        $subject = '=?UTF-8?B?' . base64_encode($subjectText) . '?=';
        $replyTo = filter_var($lead['email'], FILTER_VALIDATE_EMAIL) ? $lead['email'] : $username;
        $htmlRows = '';
        foreach ([
            'Номер заявки' => (string) $lead['leadNumber'],
            'Источник' => $lead['source'],
            'Имя' => $lead['name'],
            'Email' => $lead['email'] !== '' ? $lead['email'] : '—',
            'Контакт' => $lead['contact'] !== '' ? $lead['contact'] : '—',
            'Предпочтительный способ связи' => $lead['preferredMethod'],
        ] as $label => $value) {
            $htmlRows .= '<tr><th style="padding:8px;text-align:left;border-bottom:1px solid #e2e8f0">'
                . htmlspecialchars($label, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8')
                . '</th><td style="padding:8px;border-bottom:1px solid #e2e8f0">'
                . htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8')
                . '</td></tr>';
        }
        $html = '<!doctype html><html lang="ru"><meta charset="utf-8"><body style="font-family:Arial,sans-serif;color:#172235">'
            . '<h2>Новая заявка с developer-omsk.ru</h2><table style="border-collapse:collapse">' . $htmlRows . '</table>'
            . '<h3>Сообщение / расчёт</h3><pre style="white-space:pre-wrap;font:14px/1.6 Arial,sans-serif">'
            . htmlspecialchars($lead['message'], ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8')
            . '</pre></body></html>';
        $message = implode("\r\n", [
            'From: developer-omsk.ru <' . $username . '>',
            'To: <' . $recipient . '>',
            'Reply-To: <' . $replyTo . '>',
            'Subject: ' . $subject,
            'MIME-Version: 1.0',
            'Content-Type: text/html; charset=UTF-8',
            'Content-Transfer-Encoding: base64',
            '',
            chunk_split(base64_encode($html), 76, "\r\n"),
        ]);
        $message = preg_replace('/(?m)^\./', '..', $message) ?? $message;
        if (fwrite($socket, $message . "\r\n.\r\n") === false) {
            throw new RuntimeException('SMTP message transfer failed.');
        }
        smtpReadResponse($socket, [250], 'message delivery');
        try {
            smtpCommand($socket, 'QUIT', [221], 'session close');
        } catch (Throwable) {
            // The server accepted the message; a QUIT response cannot undo delivery.
        }
    } finally {
        fclose($socket);
    }
}

function sendTelegramNotification(string $botToken, string $chatId, array $lead): void
{
    if (!function_exists('curl_init')) {
        error_log('[developer-portfolio] Telegram notification skipped: cURL is unavailable.');
        return;
    }

    $body = implode("\n", [
        'Новая заявка с developer-omsk.ru',
        'Источник: ' . $lead['source'],
        'Имя: ' . $lead['name'],
        'Email: ' . ($lead['email'] !== '' ? $lead['email'] : '—'),
        'Контакт: ' . ($lead['contact'] !== '' ? $lead['contact'] : '—'),
        'Предпочтительный способ связи: ' . $lead['preferredMethod'],
        '',
        'Сообщение / расчёт:',
        $lead['message'],
    ]);

    $curl = curl_init('https://api.telegram.org/bot' . rawurlencode($botToken) . '/sendMessage');
    if ($curl === false) {
        error_log('[developer-portfolio] Telegram notification could not initialize.');
        return;
    }
    curl_setopt_array($curl, [
        CURLOPT_POST => true,
        CURLOPT_POSTFIELDS => http_build_query(['chat_id' => $chatId, 'text' => $body]),
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CONNECTTIMEOUT_MS => 600,
        CURLOPT_TIMEOUT_MS => 1200,
        CURLOPT_NOSIGNAL => true,
        CURLOPT_SSL_VERIFYPEER => true,
        CURLOPT_SSL_VERIFYHOST => 2,
    ]);
    $responseBody = curl_exec($curl);
    $httpStatus = (int) curl_getinfo($curl, CURLINFO_RESPONSE_CODE);
    curl_close($curl);
    $result = is_string($responseBody) ? json_decode($responseBody, true) : null;
    if ($responseBody === false || $httpStatus < 200 || $httpStatus >= 300 || !is_array($result) || ($result['ok'] ?? false) !== true) {
        error_log('[developer-portfolio] Optional Telegram notification failed; email delivery is unaffected.');
    }
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    respond(405, ['success' => false, 'error' => 'method_not_allowed']);
}

$hostHeader = strtolower((string) ($_SERVER['HTTP_HOST'] ?? ''));
$origin = (string) ($_SERVER['HTTP_ORIGIN'] ?? '');
if ($origin !== '') {
    $originHost = strtolower((string) parse_url($origin, PHP_URL_HOST));
    $requestHost = strtolower((string) parse_url('https://' . $hostHeader, PHP_URL_HOST));
    if ($originHost === '' || $requestHost === '' || $originHost !== $requestHost) {
        respond(403, ['success' => false, 'error' => 'origin_not_allowed']);
    }
}

$contentLength = (int) ($_SERVER['CONTENT_LENGTH'] ?? 0);
if ($contentLength > 16000) {
    respond(413, ['success' => false, 'error' => 'request_too_large']);
}
$contentType = strtolower((string) ($_SERVER['CONTENT_TYPE'] ?? ''));
if (!str_starts_with($contentType, 'application/json')) {
    respond(415, ['success' => false, 'error' => 'json_required']);
}
$rawBody = file_get_contents('php://input');
if ($rawBody === false || strlen($rawBody) > 16000) {
    respond(413, ['success' => false, 'error' => 'request_too_large']);
}
$input = json_decode($rawBody, true);
if (!is_array($input)) {
    respond(400, ['success' => false, 'error' => 'invalid_request']);
}
$legacyBvOsRequest = isset($input['clientName']) || isset($input['preferredMessenger']);
if ($legacyBvOsRequest) {
    $legacyMessenger = inputText($input, 'preferredMessenger');
    $legacyMethod = $legacyMessenger === 'phone' ? 'call' : $legacyMessenger;
    $input['source'] = is_array($input['calculatorData'] ?? null) ? 'calculator' : 'contact-form';
    $input['name'] = inputText($input, 'clientName');
    $input['preferredMethod'] = $legacyMethod;
    $input['contact'] = inputText($input, 'contact');
    $input['email'] = inputText($input, 'email');
    $input['message'] = inputText($input, 'message');
    $input['privacyConsent'] = true;
    $input['botcheck'] = inputText($input, 'website_url');
}
$companySite = $input['company_site'] ?? '';
$companySiteFilled = is_string($companySite) || is_numeric($companySite)
    ? trim((string) $companySite) !== ''
    : !empty($companySite);
if (
    $companySiteFilled ||
    inputText($input, 'botcheck') !== '' ||
    inputText($input, 'website_url') !== ''
) {
    respond(200, ['success' => true, 'delivery' => 'accepted']);
}

$name = preg_replace('/[\r\n\t]+/u', ' ', inputText($input, 'name')) ?? '';
$email = preg_replace('/[\r\n\t]+/u', '', inputText($input, 'email')) ?? '';
$contact = preg_replace('/[\r\n\t]+/u', ' ', inputText($input, 'contact')) ?? '';
$preferredMethod = inputText($input, 'preferredMethod') ?: 'max';
$source = inputText($input, 'source') ?: 'contact-form';
$message = inputText($input, 'message');
$sourceSection = preg_replace('/[\r\n\t]+/u', ' ', inputText($input, 'sourceSection')) ?? '';
$selectedProjectName = preg_replace('/[\r\n\t]+/u', ' ', inputText($input, 'selectedProjectName')) ?? '';
$calculatorData = normalizeCalculatorData($input['calculatorData'] ?? null);
$viewedDemos = normalizeViewedDemos($input['viewedDemos'] ?? null);
$consent = ($input['privacyConsent'] ?? $input['consent'] ?? false) === true;
$allowedMethods = ['max', 'email', 'telegram', 'whatsapp', 'call'];
$allowedSources = ['contact-form', 'project-estimator', 'calculator'];

if (
    textLength($name) < 2 || textLength($name) > 80 ||
    textLength($email) > 120 || ($email !== '' && filter_var($email, FILTER_VALIDATE_EMAIL) === false) ||
    textLength($contact) > 120 ||
    textLength($sourceSection) > 120 ||
    textLength($selectedProjectName) > 200 ||
    ($email === '' && textLength($contact) < 3) ||
    ($preferredMethod === 'email' && $email === '' && filter_var($contact, FILTER_VALIDATE_EMAIL) === false) ||
    !in_array($preferredMethod, $allowedMethods, true) ||
    !in_array($source, $allowedSources, true) ||
    textLength($message) < 10 || textLength($message) > 8000 ||
    !$consent
) {
    respond(422, ['success' => false, 'error' => 'invalid_form']);
}
if (array_key_exists('calculatorData', $input) && $input['calculatorData'] !== null && $calculatorData === null) {
    respond(422, ['success' => false, 'error' => 'invalid_calculator_data']);
}

$ip = (string) ($_SERVER['REMOTE_ADDR'] ?? 'unknown');
if (!checkLeadRateLimit($ip)) {
    $message = inputText($input, 'language') === 'en'
        ? 'Too many requests. Please try again in a few minutes.'
        : 'Слишком много запросов, попробуйте через несколько минут';
    respond(429, ['success' => false, 'error' => 'rate_limit', 'message' => $message]);
}

$config = [];
$configPath = __DIR__ . '/config.php';
if (is_file($configPath)) {
    $loadedConfig = require $configPath;
    if (is_array($loadedConfig)) {
        $config = $loadedConfig;
    }
}

$smtp = [
    'host' => configValue($config, 'SMTP_HOST', 'smtp_host'),
    'port' => configValue($config, 'SMTP_PORT', 'smtp_port'),
    'user' => configValue($config, 'SMTP_USER', 'smtp_user'),
    'pass' => configValue($config, 'SMTP_PASS', 'smtp_pass'),
];
$recipient = configValue($config, 'LEAD_EMAIL_TO', 'lead_email_to');
$recipient = $recipient !== '' ? $recipient : 'tsf@chvladisl.ru';
$smtpConfigured = $smtp['host'] !== '' && preg_match('/^(465|587)$/', $smtp['port']) === 1
    && $smtp['user'] !== '' && $smtp['pass'] !== ''
    && $recipient !== '' && filter_var($smtp['user'], FILTER_VALIDATE_EMAIL) !== false
    && filter_var($recipient, FILTER_VALIDATE_EMAIL) !== false;

$lead = [
    'leadNumber' => 'DO-' . gmdate('ymd') . '-' . strtoupper(bin2hex(random_bytes(3))),
    'source' => $source,
    'name' => $name,
    'email' => $email,
    'contact' => $contact,
    'preferredMethod' => $preferredMethod,
    'message' => $message,
];
$utmInput = is_array($input['utm'] ?? null) ? $input['utm'] : [];
$utm = [];
foreach (['source', 'medium', 'campaign'] as $utmKey) {
    $utm[$utmKey] = substr(preg_replace('/[\r\n\t]+/u', ' ', (string) ($utmInput[$utmKey] ?? '')) ?? '', 0, 120);
}
$pageUrl = safePageUrl(inputText($input, 'pageUrl'), $hostHeader);
$crmPayload = bvOsIsConfigured() ? [
    'clientName' => $name,
    'contact' => $contact !== '' ? $contact : $email,
    'preferredMessenger' => $preferredMethod === 'call' ? 'phone' : $preferredMethod,
    'message' => $message,
    'sourceSection' => $sourceSection !== '' ? $sourceSection : $source,
    'selectedProjectName' => $selectedProjectName,
    'calculatorData' => $calculatorData,
    'viewedDemos' => $viewedDemos,
    'utm' => $utm,
    'pageUrl' => $pageUrl,
    'website_url' => '',
] : null;

$botToken = configValue($config, 'TELEGRAM_BOT_TOKEN', 'telegram_bot_token');
$chatId = configValue($config, 'TELEGRAM_CHAT_ID', 'telegram_chat_id');
$telegramPayload = $botToken !== '' && $chatId !== '' ? $lead : null;

if (!$smtpConfigured) {
    error_log('[developer-portfolio] ' . json_encode([
        'event' => 'lead_logged_smtp_unconfigured',
        'createdAt' => gmdate(DATE_ATOM),
        'lead' => $lead,
    ], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES));
}

$emailSent = false;
try {
    if ($smtpConfigured) {
        sendLeadEmail($smtp, $recipient, $lead);
        $emailSent = true;
    }
} catch (Throwable $error) {
    error_log('[developer-portfolio] Email delivery failed; checking the configured CRM fallback.');
}

$crmReceipt = null;
$crmFallback = false;
if ($crmPayload !== null) {
    $crmResult = bvOsProxy('POST', $crmPayload);
    if (
        is_array($crmResult) &&
        ($crmResult['ok'] ?? false) === true &&
        (is_string($crmResult['leadNumber'] ?? null) || is_int($crmResult['leadNumber'] ?? null)) &&
        trim((string) ($crmResult['estimatedResponseTime'] ?? '')) !== ''
    ) {
        $crmReceipt = [
            'leadNumber' => ltrim(trim((string) $crmResult['leadNumber']), '#'),
            'estimatedResponseTime' => trim((string) $crmResult['estimatedResponseTime']),
        ];
    } elseif ($crmResult !== null) {
        error_log('[developer-portfolio] BV OS returned an invalid lead receipt; primary delivery is unaffected.');
    }
    $crmFallback = $crmReceipt === null;
}

if (!$emailSent && $smtpConfigured && $crmReceipt === null) {
    respond(502, ['success' => false, 'error' => 'email_delivery_failed']);
}

$delivery = $emailSent ? 'email' : ($crmReceipt !== null ? 'crm' : 'logged');
$language = inputText($input, 'language') === 'en' ? 'en' : 'ru';
$estimatedResponseTime = $delivery === 'logged'
    ? ($language === 'en' ? 'within two hours after resending the request' : 'в течение 2 часов после повторной отправки заявки')
    : ($crmReceipt['estimatedResponseTime'] ?? ($language === 'en' ? 'within two hours' : 'в течение 2 часов'));
$receipt = [
    'leadNumber' => $lead['leadNumber'],
    'estimatedResponseTime' => $estimatedResponseTime,
];
respondSuccess(
    $delivery,
    $telegramPayload,
    $telegramPayload !== null ? $botToken : null,
    $telegramPayload !== null ? $chatId : null,
    $receipt,
    $crmReceipt,
    $legacyBvOsRequest,
    $crmFallback,
    $source
);
