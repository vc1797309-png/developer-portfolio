<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, max-age=0');

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'GET') {
    http_response_code(405);
    echo json_encode(['telegramConfigured' => false]);
    exit;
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
echo json_encode(['telegramConfigured' => $botToken !== '' && $chatId !== '']);
