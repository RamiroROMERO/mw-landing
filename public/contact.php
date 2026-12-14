<?php
// Formulario de contacto de evcode.cloud: valida, aplica antispam, guarda copia y envia el correo.
declare(strict_types=1);
define('MW_CONTACT', true);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

// ---------- configuracion ----------
$defaults = [
    'to' => 'rromero.dev@hotmail.com',
    'from' => 'contact@evcode.cloud',
    'from_name' => 'Multiwork (sitio web)',
    'smtp' => ['host' => '', 'port' => 465, 'secure' => 'ssl', 'user' => '', 'pass' => '', 'verify' => true, 'peer_name' => '', 'cafile' => ''],
    'require_https' => false,
    'copy_to' => 'contact@evcode.cloud', // copia del aviso en este buzon ('' = sin copia)
    'allow_mail_fallback' => false, // true = permitir mail() del servidor si no hay SMTP (sale sin DKIM y suele caer en spam)
    'allowed_hosts' => ['evcode.cloud', 'www.evcode.cloud', 'localhost', '127.0.0.1'],
    'ip_header' => '',
    'min_fill_ms' => 1500,
    'min_gap_seconds' => 30,
    'max_per_hour' => 5,
    'leads_file' => __DIR__ . '/leads/leads.jsonl',
];
$cfg = $defaults;
$cfgPaths = [dirname(__DIR__) . '/mw-config.php', __DIR__ . '/mw-config.php', __DIR__ . '/config.php'];
$cfgSource = '';
foreach ($cfgPaths as $path) {
    if (is_file($path)) {
        $custom = require $path;
        if (is_array($custom)) {
            $cfg = array_replace_recursive($defaults, $custom);
            $cfgSource = $path;
            break;
        }
    }
}

// ---------- utilidades ----------
function reply(int $code, array $payload): void
{
    http_response_code($code);
    echo json_encode($payload, JSON_UNESCAPED_UNICODE);
    exit;
}

function fail(int $code, string $msg, array $fields = []): void
{
    reply($code, ['ok' => false, 'error' => $msg] + ($fields ? ['fields' => $fields] : []));
}

function cut(string $v, int $max): string
{
    return function_exists('mb_substr') ? mb_substr($v, 0, $max, 'UTF-8') : substr($v, 0, $max);
}

function len(string $v): int
{
    return function_exists('mb_strlen') ? mb_strlen($v, 'UTF-8') : strlen($v);
}

/** Texto de una sola linea: sin caracteres de control (evita inyeccion de cabeceras). */
function line(?string $v, int $max): string
{
    $v = preg_replace('/[\x00-\x1F\x7F]+/u', ' ', (string)$v) ?? '';
    return cut(trim(preg_replace('/\s{2,}/u', ' ', $v) ?? ''), $max);
}

function mime(string $text): string
{
    return '=?UTF-8?B?' . base64_encode($text) . '?=';
}

function clientIp(array $cfg): string
{
    $h = $cfg['ip_header'];
    $ip = $h !== '' ? ($_SERVER[$h] ?? '') : '';
    $ip = trim(explode(',', (string)$ip)[0]);
    return filter_var($ip, FILTER_VALIDATE_IP) ? $ip : ($_SERVER['REMOTE_ADDR'] ?? '0.0.0.0');
}

// ---------- solicitud ----------
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    fail(405, 'Método no permitido.');
}

$raw = file_get_contents('php://input', false, null, 0, 20000);
if ($raw === false || strlen($raw) >= 20000) {
    fail(413, 'La solicitud es demasiado grande.');
}
$data = json_decode($raw, true);
if (!is_array($data)) {
    fail(400, 'Solicitud inválida.');
}

// Opcionalmente, solo por HTTPS (los datos de la persona viajan cifrados).
if ($cfg['require_https']) {
    $https = (!empty($_SERVER['HTTPS']) && strtolower((string)$_SERVER['HTTPS']) !== 'off')
        || strtolower((string)($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '')) === 'https';
    $sHost = strtolower(preg_replace('/:\d+$/', '', (string)($_SERVER['HTTP_HOST'] ?? '')));
    if (!$https && !in_array($sHost, ['localhost', '127.0.0.1'], true)) {
        fail(400, 'Abre el sitio con https:// para enviar el formulario.');
    }
}

// Solo se aceptan envios desde el propio sitio.
$origin = (string)($_SERVER['HTTP_ORIGIN'] ?? '');
if ($origin !== '') {
    $oHost = strtolower((string)parse_url($origin, PHP_URL_HOST));
    $sHost = strtolower(preg_replace('/:\d+$/', '', (string)($_SERVER['HTTP_HOST'] ?? '')));
    if ($oHost !== $sHost && !in_array($oHost, array_map('strtolower', $cfg['allowed_hosts']), true)) {
        fail(403, 'Origen no permitido.');
    }
}

// Antispam silencioso: parece exito para no dar pistas al bot.
$bot = !empty($data['website']) || (int)($data['elapsed'] ?? 0) < (int)$cfg['min_fill_ms'];
if ($bot) {
    reply(200, ['ok' => true]);
}

// ---------- validacion ----------
$name = line($data['name'] ?? '', 80);
$company = line($data['company'] ?? '', 80);
$email = line($data['email'] ?? '', 120);
$phone = line($data['phone'] ?? '', 30);
$message = cut(trim(str_replace("\0", '', (string)($data['message'] ?? ''))), 1500);

$errors = [];
if (len($name) < 2) {
    $errors['name'] = 'Escribe tu nombre.';
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors['email'] = 'Escribe un correo válido.';
}
if ($phone !== '' && !preg_match('/^[0-9+().\-\s]{6,30}$/', $phone)) {
    $errors['phone'] = 'Escribe un teléfono válido.';
}
if (preg_match_all('~https?://|www\.~i', $message . ' ' . $company . ' ' . $name) > 2) {
    $errors['message'] = 'El mensaje no puede llevar tantos enlaces.';
}
if ($errors) {
    fail(422, 'Revisa los datos marcados.', $errors);
}

// ---------- limite por IP ----------
$ip = clientIp($cfg);
$store = sys_get_temp_dir() . '/mw_contact_' . md5($ip) . '.json';
$fh = @fopen($store, 'c+');
$now = time();
if ($fh) {
    flock($fh, LOCK_EX);
    $times = json_decode((string)stream_get_contents($fh), true);
    $times = array_values(array_filter(is_array($times) ? $times : [], fn($t) => is_int($t) && $now - $t < 3600));
    $last = $times ? max($times) : 0;
    if ($last && $now - $last < (int)$cfg['min_gap_seconds']) {
        flock($fh, LOCK_UN);
        fclose($fh);
        fail(429, 'Espera unos segundos antes de enviar otro mensaje.');
    }
    if (count($times) >= (int)$cfg['max_per_hour']) {
        flock($fh, LOCK_UN);
        fclose($fh);
        fail(429, 'Has enviado varios mensajes seguidos. Intenta de nuevo más tarde o escríbenos por WhatsApp.');
    }
    $times[] = $now;
    ftruncate($fh, 0);
    rewind($fh);
    fwrite($fh, json_encode($times));
    flock($fh, LOCK_UN);
    fclose($fh);
}

// ---------- copia del contacto ----------
$when = date('Y-m-d H:i:s');
if ($cfg['leads_file'] !== '') {
    $entry = json_encode([
        'date' => $when, 'ip' => $ip, 'name' => $name, 'company' => $company,
        'email' => $email, 'phone' => $phone, 'message' => $message,
    ], JSON_UNESCAPED_UNICODE) . "\n";
    @file_put_contents($cfg['leads_file'], $entry, FILE_APPEND | LOCK_EX);
}

// ---------- correo ----------
$subject = 'Nuevo contacto Multiwork: ' . $name . ($company !== '' ? ' (' . $company . ')' : '');
$mailData = [
    'name' => $name, 'company' => $company, 'email' => $email, 'phone' => $phone,
    'message' => $message, 'when' => $when, 'ip' => $ip,
];
require __DIR__ . '/email-template.php';
$text = mw_email_text($mailData);
$html = mw_email_html($mailData);

$b = 'mw_' . bin2hex(random_bytes(8));
$fromAddr = (string)$cfg['from'];
$domain = substr(strrchr($fromAddr, '@') ?: '@evcode.cloud', 1);
$headers = [
    'From: ' . mime((string)$cfg['from_name']) . ' <' . $fromAddr . '>',
    '@TO@',
    'Reply-To: ' . mime($name) . ' <' . $email . '>',
    'Subject: ' . mime($subject),
    'Date: ' . date('r'),
    '@MID@',
    'MIME-Version: 1.0',
    'Auto-Submitted: auto-generated',
    'X-Auto-Response-Suppress: All',
    'Content-Type: multipart/alternative; boundary="' . $b . '"',
];
$part = fn(string $type, string $content): string =>
    '--' . $b . "\r\nContent-Type: $type; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
    . chunk_split(base64_encode($content), 76, "\r\n");
$mimeBody = $part('text/plain', $text) . $part('text/html', $html) . '--' . $b . "--\r\n";

$sent = false;
try {
    if ($cfg['smtp']['host'] !== '') {
        require __DIR__ . '/mailer.php';
        // Un mensaje por destinatario, cada uno con su propio "To" (un buzon que no aparece en las
        // cabeceras es una senal clasica de spam). El principal debe enviarse; la copia es de cortesia.
        $rcpts = array_values(array_unique(array_filter([(string)$cfg['to'], (string)$cfg['copy_to']])));
        $build = fn(string $to): string => str_replace(
            ['@TO@', '@MID@'],
            ['To: <' . $to . '>', 'Message-ID: <' . bin2hex(random_bytes(10)) . '@' . $domain . '>'],
            implode("\r\n", $headers)
        ) . "\r\n\r\n" . $mimeBody;
        foreach ($rcpts as $i => $to) {
            try {
                (new MwSmtp($cfg['smtp']))->send($fromAddr, [$to], $build($to));
                $sent = true;
            } catch (Throwable $ex) {
                if ($i === 0) { throw $ex; }
                error_log('[contact.php] fallo la copia a ' . $to . ': ' . $ex->getMessage());
            }
        }
    } elseif ($cfg['allow_mail_fallback']) {
        // Respaldo explicito: mail() del servidor. Las cabeceras To y Subject las agrega mail().
        $extra = array_values(array_filter($headers, fn($h) => !preg_match('/^(To|Subject|@TO@|@MID@)/i', $h)));
        $sent = mail((string)$cfg['to'], mime($subject), $mimeBody, implode("\r\n", $extra), '-f' . $fromAddr);
    } else {
        error_log('[contact.php] SMTP no configurado: no se envia sin autenticar (mail() sale sin DKIM y cae en spam). '
            . 'Se buscó la configuración en: ' . implode(' | ', $cfgPaths)
            . ($cfgSource !== '' ? ' (se cargó ' . $cfgSource . ' pero sin smtp.host)' : ' (no se encontró ninguna)'));
    }
} catch (Throwable $ex) {
    error_log('[contact.php] ' . $ex->getMessage() . ($cfgSource !== '' ? ' (config: ' . $cfgSource . ')' : ''));
}

if (!$sent) {
    fail(502, 'No pudimos enviar tu mensaje en este momento. Escríbenos por WhatsApp o inténtalo más tarde.');
}
reply(200, ['ok' => true]);
