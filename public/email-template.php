<?php
// Plantilla del correo que recibe el equipo cuando alguien llena el formulario.
// HTML "a prueba de clientes de correo": tablas, estilos en linea y colores de respaldo (Outlook, Gmail, Hotmail).
if (!defined('MW_CONTACT')) { http_response_code(403); exit; }

/** Iniciales para el avatar (hasta 2 letras). */
function mw_initials(string $name): string
{
    $parts = preg_split('/\s+/u', trim($name)) ?: [];
    $out = '';
    foreach (array_slice(array_filter($parts), 0, 2) as $p) {
        $out .= function_exists('mb_substr') ? mb_strtoupper(mb_substr($p, 0, 1, 'UTF-8'), 'UTF-8') : strtoupper($p[0]);
    }
    return $out !== '' ? $out : '?';
}

/** Numero para wa.me: 8 digitos = Honduras (504); con codigo de pais se respeta; si no parece valido, vacio. */
function mw_whatsapp_number(string $phone): string
{
    $digits = preg_replace('/\D+/', '', $phone) ?? '';
    if (strlen($digits) === 8) { return '504' . $digits; }
    if (strlen($digits) >= 10 && strlen($digits) <= 15) { return $digits; }
    return '';
}

/**
 * @param array{name:string,company:string,email:string,phone:string,message:string,when:string,ip:string} $d
 */
function mw_email_html(array $d): string
{
    $e = fn(string $s): string => htmlspecialchars($s, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    $name = $d['name'];
    $first = trim(explode(' ', $name)[0]) ?: $name;
    $company = $d['company'];
    $hasMsg = trim($d['message']) !== '';
    $wa = mw_whatsapp_number($d['phone']);

    $mailSubject = rawurlencode('Re: Tu solicitud de demostración de Multiwork');
    $mailBody = rawurlencode("Hola $first,\n\nGracias por escribirnos. ");
    $replyUrl = 'mailto:' . $d['email'] . '?subject=' . $mailSubject . '&body=' . $mailBody;
    $waUrl = $wa !== '' ? 'https://wa.me/' . $wa . '?text=' . rawurlencode("Hola $first, gracias por tu interés en Multiwork. Te escribimos para coordinar tu demostración.") : '';

    $preheader = $name . ($company !== '' ? ' (' . $company . ')' : '') . ' solicitó una demostración · ' . $d['email'];

    $field = function (string $label, string $valueHtml): string {
        return '<td valign="top" style="padding:0 12px 18px 0;">'
            . '<div style="font-size:11px;line-height:14px;letter-spacing:1px;text-transform:uppercase;color:#94a3b8;font-weight:700;">' . $label . '</div>'
            . '<div style="font-size:15px;line-height:22px;color:#0f172a;font-weight:600;word-break:break-word;">' . $valueHtml . '</div></td>';
    };
    $dash = '<span style="color:#94a3b8;font-weight:400;">No indicado</span>';
    $emailHtml = '<a href="mailto:' . $e($d['email']) . '" style="color:#1e4fd8;text-decoration:none;">' . $e($d['email']) . '</a>';
    $phoneHtml = $d['phone'] !== ''
        ? '<a href="tel:' . $e(preg_replace('/[^0-9+]/', '', $d['phone']) ?? '') . '" style="color:#1e4fd8;text-decoration:none;">' . $e($d['phone']) . '</a>'
        : $dash;

    $button = function (string $href, string $label, string $bg, string $extra = '') use ($e): string {
        return '<td align="center" bgcolor="' . $bg . '" style="border-radius:10px;' . $extra . '">'
            . '<a href="' . $e($href) . '" target="_blank" style="display:inline-block;padding:13px 22px;font-family:Segoe UI,Helvetica,Arial,sans-serif;'
            . 'font-size:14px;font-weight:700;color:#ffffff;text-decoration:none;border-radius:10px;">' . $label . '</a></td>';
    };

    $buttons = '<table role="presentation" cellspacing="0" cellpadding="0" border="0"><tr>'
        . $button($replyUrl, 'Responder por correo &rarr;', '#1e4fd8');
    if ($waUrl !== '') {
        $buttons .= '<td width="10" style="font-size:0;line-height:0;">&nbsp;</td>' . $button($waUrl, 'Escribir por WhatsApp', '#16a34a');
    }
    $buttons .= '</tr></table>';

    $messageBlock = $hasMsg
        ? '<tr><td style="padding:8px 32px 8px;">'
          . '<div style="font-size:11px;line-height:14px;letter-spacing:1px;text-transform:uppercase;color:#94a3b8;font-weight:700;padding-bottom:8px;">Mensaje</div>'
          . '<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"><tr>'
          . '<td width="4" bgcolor="#2563eb" style="border-radius:4px;font-size:0;line-height:0;">&nbsp;</td>'
          . '<td bgcolor="#f1f5f9" style="padding:16px 18px;border-radius:0 12px 12px 0;font-size:15px;line-height:24px;color:#1e293b;">'
          . nl2br($e($d['message']), false) . '</td></tr></table></td></tr>'
        : '<tr><td style="padding:8px 32px;font-size:14px;color:#94a3b8;">La persona no dejó un mensaje adicional.</td></tr>';

    $font = "font-family:'Segoe UI',Helvetica,Arial,sans-serif;";

    return '<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8">'
        . '<meta name="viewport" content="width=device-width,initial-scale=1">'
        . '<meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light">'
        . '<title>Nuevo contacto Multiwork</title></head>'
        . '<body style="margin:0;padding:0;background-color:#eef2f7;' . $font . '">'
        . '<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="#eef2f7"><tr><td align="center" style="padding:28px 12px;">'
        . '<table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:600px;background-color:#ffffff;border-radius:18px;overflow:hidden;' . $font . '">'

        // ---- encabezado de marca ----
        . '<tr><td bgcolor="#0d1330" style="background-color:#0d1330;background-image:linear-gradient(135deg,#0d1330 0%,#1b2160 100%);padding:28px 32px 30px;">'
        . '<table role="presentation" cellspacing="0" cellpadding="0" border="0"><tr>'
        . '<td valign="middle" style="padding-right:10px;"><img src="https://evcode.cloud/mw-logo.png" width="34" alt="" style="display:block;border:0;height:auto;"></td>'
        . '<td valign="middle" style="font-size:20px;font-weight:800;letter-spacing:1px;color:#ffffff;">MULTI<span style="color:#38bdf8;">WORK</span></td>'
        . '</tr></table>'
        . '<div style="margin-top:22px;"><span style="display:inline-block;padding:5px 12px;border:1px solid #3b4fa8;border-radius:999px;background-color:#18205a;font-size:11px;font-weight:700;letter-spacing:1px;color:#93c5fd;text-transform:uppercase;">Nuevo contacto desde la web</span></div>'
        . '<div style="margin-top:14px;font-size:26px;line-height:32px;font-weight:800;color:#ffffff;">' . $e($name) . ' quiere ver Multiwork</div>'
        . '<div style="margin-top:8px;font-size:13px;color:#a5b4fc;">' . $e($d['when']) . '</div>'
        . '</td></tr>'

        // ---- tarjeta del contacto ----
        . '<tr><td style="padding:28px 32px 6px;">'
        . '<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"><tr>'
        . '<td width="56" valign="top"><table role="presentation" cellspacing="0" cellpadding="0" border="0"><tr>'
        . '<td width="52" height="52" align="center" valign="middle" bgcolor="#e0e7ff" style="width:52px;height:52px;border-radius:26px;font-size:18px;font-weight:800;color:#3730a3;">' . $e(mw_initials($name)) . '</td></tr></table></td>'
        . '<td valign="middle" style="padding-left:14px;"><div style="font-size:19px;line-height:24px;font-weight:800;color:#0f172a;">' . $e($name) . '</div>'
        . '<div style="font-size:14px;line-height:20px;color:#64748b;">' . ($company !== '' ? $e($company) : 'Empresa no indicada') . '</div></td>'
        . '</tr></table></td></tr>'

        . '<tr><td style="padding:22px 32px 0;"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border-top:1px solid #e2e8f0;">'
        . '<tr><td style="padding-top:20px;"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"><tr>'
        . $field('Correo electrónico', $emailHtml) . $field('Teléfono', $phoneHtml)
        . '</tr></table></td></tr></table></td></tr>'

        . $messageBlock

        // ---- acciones ----
        . '<tr><td style="padding:24px 32px 30px;">' . $buttons . '</td></tr>'

        // ---- pie ----
        . '<tr><td bgcolor="#f8fafc" style="padding:18px 32px;border-top:1px solid #e2e8f0;font-size:12px;line-height:18px;color:#64748b;">'
        . 'Este aviso se generó automáticamente desde el formulario de <strong style="color:#334155;">evcode.cloud</strong>. '
        . 'Puedes responder directamente a este correo para escribirle a ' . $e($first) . '.'
        . '<div style="margin-top:6px;color:#94a3b8;">IP ' . $e($d['ip']) . ' &middot; ' . $e($d['when']) . '</div>'
        . '</td></tr>'

        . '</table></td></tr></table></body></html>';
}

/** Version en texto plano (se muestra en clientes sin HTML y mejora la entregabilidad). */
function mw_email_text(array $d): string
{
    $line = str_repeat('-', 44);
    $out = "NUEVO CONTACTO DESDE LA WEB - MULTIWORK\r\n$line\r\n\r\n";
    $out .= 'Nombre:   ' . $d['name'] . "\r\n";
    $out .= 'Empresa:  ' . ($d['company'] !== '' ? $d['company'] : '(no indicada)') . "\r\n";
    $out .= 'Correo:   ' . $d['email'] . "\r\n";
    $out .= 'Telefono: ' . ($d['phone'] !== '' ? $d['phone'] : '(no indicado)') . "\r\n";
    $out .= 'Fecha:    ' . $d['when'] . "\r\n\r\n";
    $out .= "MENSAJE\r\n$line\r\n" . (trim($d['message']) !== '' ? $d['message'] : '(sin mensaje)') . "\r\n$line\r\n\r\n";
    $out .= 'Responde a este correo para escribirle directamente a ' . $d['name'] . ".\r\n";
    $out .= 'Enviado desde el formulario de evcode.cloud (IP ' . $d['ip'] . ").\r\n";
    return $out;
}
