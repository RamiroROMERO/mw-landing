<?php
// Recibe el formulario de contacto (JSON) y lo envia por correo.
// Configura DESTINO y REMITENTE antes de publicar. REMITENTE debe ser una cuenta del dominio.
const DESTINO   = 'rromero.dev@hotmail.com';
const REMITENTE = 'no-reply@evcode.cloud';

header('Content-Type: application/json; charset=utf-8');

function fail(int $code, string $msg): void {
    http_response_code($code);
    echo json_encode(['ok' => false, 'error' => $msg]);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') fail(405, 'Metodo no permitido.');

$data = json_decode(file_get_contents('php://input'), true);
if (!is_array($data)) fail(400, 'Solicitud invalida.');

// Anti-spam: el campo "website" debe venir vacio. Responde ok para no dar pistas.
if (!empty($data['website'])) { echo json_encode(['ok' => true]); exit; }

// Limite simple por IP: un envio cada 30 segundos.
$flag = sys_get_temp_dir() . '/mwl_' . md5($_SERVER['REMOTE_ADDR'] ?? 'x');
if (is_file($flag) && time() - filemtime($flag) < 30) fail(429, 'Espera unos segundos antes de reenviar.');

function clean(?string $v, int $max): string {
    $v = trim((string)$v);
    $v = str_replace(["\r", "\n"], ' ', $v); // evita inyeccion de cabeceras
    return mb_substr($v, 0, $max);
}

$name    = clean($data['name'] ?? '', 80);
$company = clean($data['company'] ?? '', 80);
$email   = clean($data['email'] ?? '', 120);
$phone   = clean($data['phone'] ?? '', 30);
$message = mb_substr(trim((string)($data['message'] ?? '')), 0, 1500);

if ($name === '') fail(422, 'El nombre es obligatorio.');
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) fail(422, 'El correo no es valido.');

$body = "Nombre: $name\nEmpresa: $company\nCorreo: $email\nTelefono: $phone\n\nMensaje:\n$message\n";
$headers = [
    'From' => REMITENTE,
    'Reply-To' => $email,
    'Content-Type' => 'text/plain; charset=UTF-8',
];

$ok = mail(DESTINO, '=?UTF-8?B?' . base64_encode('Nuevo contacto Multiwork') . '?=', $body, $headers);
if (!$ok) fail(500, 'No se pudo enviar el mensaje. Intenta mas tarde.');

touch($flag);
echo json_encode(['ok' => true]);
