<?php
declare(strict_types=1);

/**
 * Приймає заявку з кошика (JSON) і надсилає її менеджеру в Telegram.
 * Токен і chat_id краще тримати у змінних середовища:
 *   TP_TELEGRAM_TOKEN, TP_TELEGRAM_CHAT_ID
 * Значення нижче — робочий запасний варіант для поточного хостингу.
 */

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

function respond(int $status, array $payload): void
{
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function limit_text(string $value, int $limit): string
{
    if (function_exists('mb_substr')) {
        return mb_substr($value, 0, $limit, 'UTF-8');
    }
    return substr($value, 0, $limit);
}

function e(string $value): string
{
    return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

/* ---------- 1. Метод і тип запиту ---------- */

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['ok' => false, 'error' => 'Метод не підтримується']);
}

$contentType = strtolower((string) ($_SERVER['CONTENT_TYPE'] ?? ''));
if ($contentType !== '' && strpos($contentType, 'application/json') === false) {
    respond(415, ['ok' => false, 'error' => 'Очікується application/json']);
}

$rawBody = file_get_contents('php://input');
if ($rawBody === false || trim($rawBody) === '') {
    respond(400, ['ok' => false, 'error' => 'Порожні дані запиту']);
}

if (strlen($rawBody) > 65536) {
    respond(413, ['ok' => false, 'error' => 'Занадто великий запит']);
}

$input = json_decode($rawBody, true);
if (!is_array($input)) {
    respond(400, ['ok' => false, 'error' => 'Некоректний формат даних']);
}

/* ---------- 2. Захист від спаму ---------- */

// Honeypot: приховане поле не має бути заповнене.
$honeypot = trim((string) ($input['company'] ?? ''));
if ($honeypot !== '') {
    respond(200, ['ok' => true]); // імітуємо успіх, щоб бот не підбирав обхід
}

// Обмеження частоти: не більше 5 заявок за 10 хвилин з однієї адреси.
$ip = (string) ($_SERVER['REMOTE_ADDR'] ?? 'unknown');
$rateWindow = 600;
$rateLimit = 5;
$rateFile = sys_get_temp_dir() . DIRECTORY_SEPARATOR . 'tp_order_' . hash('sha256', $ip) . '.json';
$now = time();
$hits = [];

if (is_file($rateFile)) {
    $stored = @file_get_contents($rateFile);
    $decoded = $stored !== false ? json_decode($stored, true) : null;
    if (is_array($decoded)) {
        foreach ($decoded as $hit) {
            if (is_int($hit) && $hit > $now - $rateWindow) {
                $hits[] = $hit;
            }
        }
    }
}

if (count($hits) >= $rateLimit) {
    respond(429, ['ok' => false, 'error' => 'Забагато заявок. Спробуйте пізніше.']);
}

$hits[] = $now;
@file_put_contents($rateFile, json_encode($hits), LOCK_EX);

/* ---------- 3. Валідація ---------- */

$name = trim((string) ($input['name'] ?? ''));
$phone = trim((string) ($input['phone'] ?? ''));
$comment = trim((string) ($input['comment'] ?? ''));
$items = trim((string) ($input['items'] ?? ''));
$total = trim((string) ($input['total'] ?? ''));

$nameLength = function_exists('mb_strlen') ? mb_strlen($name, 'UTF-8') : strlen($name);
if ($nameLength < 2 || $nameLength > 80) {
    respond(422, ['ok' => false, 'error' => "Вкажіть ім'я (2–80 символів)"]);
}

$phoneDigits = preg_replace('/\D+/', '', $phone);
$phoneDigits = is_string($phoneDigits) ? $phoneDigits : '';
if (strlen($phoneDigits) < 9 || strlen($phoneDigits) > 15) {
    respond(422, ['ok' => false, 'error' => 'Вкажіть коректний номер телефону']);
}

if ($comment !== '' && strlen($comment) > 4000) {
    respond(422, ['ok' => false, 'error' => 'Коментар задовгий (до 4000 байт)']);
}

if ($items === '') {
    respond(422, ['ok' => false, 'error' => 'Кошик порожній — додайте товар']);
}

if (strlen($items) > 8000) {
    respond(422, ['ok' => false, 'error' => 'Список товарів задовгий']);
}

if (strlen($total) > 64) {
    $total = limit_text($total, 64);
}

/* ---------- 4. Формування повідомлення ---------- */

$token = trim((string) (getenv('TP_TELEGRAM_TOKEN') ?: '9207979555:AAHS7HSmw9w6r6U0YuhJRNaoHT1Rkn8P0Pc'));
$chatId = trim((string) (getenv('TP_TELEGRAM_CHAT_ID') ?: '6551268752'));

$dateLabel = date('d.m.Y H:i');
$itemsText = limit_text($items, 3200);

$text = "🛒 <b>Нове замовлення (Тюнінг Плюс)</b>\n"
    . "🕒 " . e($dateLabel) . "\n\n"
    . "👤 <b>Ім'я:</b> " . e($name) . "\n"
    . "📞 <b>Телефон:</b> " . e($phone) . "\n"
    . ($comment !== '' ? "💬 <b>Коментар:</b> " . e($comment) . "\n" : '')
    . "\n📦 <b>Товари:</b>\n" . e($itemsText) . "\n\n"
    . "💰 <b>Разом:</b> " . e($total !== '' ? $total : '0 грн');

$text = limit_text($text, 3900);

/* ---------- 5. Відправка в Telegram ---------- */

if (!function_exists('curl_init')) {
    error_log('send-order: PHP cURL extension is not available');
    respond(500, ['ok' => false, 'error' => 'Сервіс тимчасово недоступний. Зателефонуйте нам.']);
}

$ch = curl_init('https://api.telegram.org/bot' . $token . '/sendMessage');
if ($ch === false) {
    respond(500, ['ok' => false, 'error' => 'Сервіс тимчасово недоступний. Зателефонуйте нам.']);
}

curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_CONNECTTIMEOUT => 5,
    CURLOPT_TIMEOUT => 12,
    CURLOPT_SSL_VERIFYPEER => true,
    CURLOPT_SSL_VERIFYHOST => 2,
    CURLOPT_HTTPHEADER => ['Content-Type: application/x-www-form-urlencoded'],
    CURLOPT_POSTFIELDS => http_build_query([
        'chat_id' => $chatId,
        'text' => $text,
        'parse_mode' => 'HTML',
        'disable_web_page_preview' => 'true',
    ]),
]);

$result = curl_exec($ch);
$curlError = curl_error($ch);
$httpCode = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

$tgData = is_string($result) ? json_decode($result, true) : null;
$ok = is_string($result)
    && $httpCode === 200
    && is_array($tgData)
    && ($tgData['ok'] ?? false) === true;

if (!$ok) {
    error_log(sprintf(
        'send-order: Telegram error (HTTP %d): %s %s',
        $httpCode,
        $curlError !== '' ? $curlError : 'no curl error',
        is_array($tgData) && isset($tgData['description']) ? (string) $tgData['description'] : 'no description'
    ));
    respond(502, [
        'ok' => false,
        'error' => 'Не вдалося надіслати заявку. Спробуйте ще раз або зателефонуйте +380 (67) 622-61-61.',
    ]);
}

respond(200, ['ok' => true]);
