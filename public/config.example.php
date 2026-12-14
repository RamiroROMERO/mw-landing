<?php
// Copia este archivo como config.php (junto a contact.php) o, mejor, como mw-config.php UNA CARPETA ARRIBA
// de la carpeta publica, y completa los datos. config.php NO se sube al repositorio.
if (!defined('MW_CONTACT')) { http_response_code(403); exit; }

return [
    // Quien recibe los contactos.
    'to'        => 'rromero.dev@hotmail.com',

    // Remitente: debe ser la MISMA cuenta del SMTP (Hostinger lo exige) para que no caiga en spam.
    'from'      => 'contact@evcode.cloud',
    'from_name' => 'Multiwork (sitio web)',

    // SMTP autenticado (recomendado). Deja 'host' vacio para usar mail() del servidor (menos confiable).
    // secure: 'ssl' (puerto 465), 'tls' (STARTTLS, puerto 587) o '' (sin cifrado, solo pruebas).
    'smtp' => [
        'host'   => 'smtp.hostinger.com',   // Hostinger: smtp.hostinger.com, puerto 465, ssl
        'port'   => 465,
        'secure' => 'ssl',
        'user'   => 'contact@evcode.cloud',
        'pass'   => '',                     // la contrasena del buzon (se escribe solo en el servidor)
        // Seguridad TLS: se exige TLS 1.2+ y se verifica el certificado del servidor.
        // 'peer_name': usalo si el certificado esta a nombre del servidor del hosting (ej. 'srv123.hosting.com')
        //              y no del host al que te conectas (ej. 'mail.evcode.cloud').
        // 'cafile':    ruta a un CA propio, solo si el certificado no lo firma una entidad conocida.
        // 'verify':    dejalo en true. Ponerlo en false desactiva la proteccion contra interceptacion.
        'verify'    => true,
        'peer_name' => '',
        'cafile'    => '',
    ],

    // true = rechazar el envio del formulario si el sitio se abrio por http:// (recomendado cuando
    // evcode.cloud ya tiene certificado SSL). localhost siempre se permite.
    // Copia del aviso en otro buzon (el del dominio, para leerlo en el webmail aunque el principal lo mande a spam).
    'copy_to' => 'contact@evcode.cloud',

    'require_https' => false,

    // Dominios desde los que se acepta el formulario (revisa la cabecera Origin).
    'allowed_hosts' => ['evcode.cloud', 'www.evcode.cloud', 'localhost', '127.0.0.1'],

    // Si el sitio esta detras de un proxy (Cloudflare, etc.), la cabecera que trae la IP real
    // (ej. 'HTTP_CF_CONNECTING_IP'). Vacio = usar REMOTE_ADDR.
    'ip_header' => '',

    // Antispam.
    'min_fill_ms'      => 1500,  // tiempo minimo entre cargar el formulario y enviarlo
    'min_gap_seconds'  => 30,    // espera entre dos envios de la misma IP
    'max_per_hour'     => 5,     // envios por hora por IP

    // Copia de cada contacto (por si el correo falla). Vacio = no guardar.
    'leads_file' => __DIR__ . '/leads/leads.jsonl',
];
