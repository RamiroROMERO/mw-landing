<?php
// Cliente SMTP minimo (sin dependencias). Soporta SSL implicito (puerto 465), STARTTLS (587) y sin cifrado.
// Solo se usa desde contact.php.
if (!defined('MW_CONTACT')) { http_response_code(403); exit; }

final class MwSmtp
{
    private $fp;
    private array $c;

    public function __construct(array $config)
    {
        $this->c = $config + [
            'host' => '', 'port' => 465, 'secure' => 'ssl', 'user' => '', 'pass' => '', 'timeout' => 12,
            'verify' => true,   // verificar el certificado del servidor (NO desactivar en produccion)
            'cafile' => '',     // CA propia, si el certificado no lo firma una entidad conocida
            'peer_name' => '',  // nombre esperado en el certificado, si difiere del host
        ];
    }

    /** TLS 1.2 como minimo (y 1.3 si PHP lo soporta). */
    private function cryptoMethod(): int
    {
        $m = STREAM_CRYPTO_METHOD_TLSv1_2_CLIENT;
        if (defined('STREAM_CRYPTO_METHOD_TLSv1_3_CLIENT')) { $m |= STREAM_CRYPTO_METHOD_TLSv1_3_CLIENT; }
        return $m;
    }

    private static function isLoopback(string $host): bool
    {
        return in_array(strtolower($host), ['localhost', '127.0.0.1', '::1'], true);
    }

    /** Envia un mensaje ya armado (cabeceras + cuerpo, con CRLF). Lanza RuntimeException si algo falla. */
    public function send(string $from, array $recipients, string $rawMessage): void
    {
        // Nunca se envian credenciales en claro por la red: sin cifrado solo se permite en la propia maquina.
        if ($this->c['user'] !== '' && $this->c['secure'] === '' && !self::isLoopback((string)$this->c['host'])) {
            throw new RuntimeException('SMTP sin cifrado con usuario y clave no esta permitido: usa secure = ssl o tls.');
        }
        if (!in_array($this->c['secure'], ['ssl', 'tls', ''], true)) {
            throw new RuntimeException('Valor de secure no valido (usa ssl, tls o vacio).');
        }
        $this->connect();
        try {
            $this->expect(220);
            $this->hello();
            if ($this->c['secure'] === 'tls') {
                // Si el servidor no soporta STARTTLS, falla aqui: nunca se degrada a texto plano.
                $this->cmd('STARTTLS', 220);
                if (@stream_socket_enable_crypto($this->fp, true, $this->cryptoMethod()) !== true) {
                    throw new RuntimeException('No se pudo establecer TLS seguro con el servidor SMTP (certificado o version no validos).');
                }
                $this->hello();
            }
            if ($this->c['user'] !== '') {
                $this->cmd('AUTH LOGIN', 334);
                $this->cmd(base64_encode($this->c['user']), 334);
                $this->cmd(base64_encode($this->c['pass']), 235);
            }
            $this->cmd('MAIL FROM:<' . $from . '>', 250);
            foreach ($recipients as $to) {
                $this->cmd('RCPT TO:<' . $to . '>', [250, 251]);
            }
            $this->cmd('DATA', 354);
            // Normaliza saltos de linea y escapa las lineas que empiezan con punto.
            $body = preg_replace("/\r\n|\r|\n/", "\r\n", $rawMessage);
            $body = preg_replace('/^\./m', '..', $body);
            $this->write($body . "\r\n.");
            $this->expect(250);
            @$this->cmd('QUIT', 221);
        } finally {
            if (is_resource($this->fp)) { @fclose($this->fp); }
        }
    }

    private function connect(): void
    {
        $scheme = $this->c['secure'] === 'ssl' ? 'ssl://' : 'tcp://';
        $verify = (bool)$this->c['verify'];
        $ssl = [
            'verify_peer' => $verify,
            'verify_peer_name' => $verify,
            'allow_self_signed' => false,
            'SNI_enabled' => true,
            'crypto_method' => $this->cryptoMethod(),
        ];
        if ($this->c['cafile'] !== '') { $ssl['cafile'] = (string)$this->c['cafile']; }
        $ssl['peer_name'] = $this->c['peer_name'] !== '' ? (string)$this->c['peer_name'] : (string)$this->c['host'];
        $ctx = stream_context_create(['ssl' => $ssl]);
        $this->fp = @stream_socket_client(
            $scheme . $this->c['host'] . ':' . $this->c['port'], $errno, $errstr,
            (float)$this->c['timeout'], STREAM_CLIENT_CONNECT, $ctx
        );
        if (!$this->fp) {
            $hint = $errstr !== '' ? $errstr : ($this->c['secure'] === 'ssl'
                ? 'conexion SSL no establecida (certificado no valido, nombre distinto, o version de TLS insegura)'
                : 'sin respuesta del servidor');
            throw new RuntimeException("No se pudo conectar al servidor SMTP ($errno): $hint");
        }
        stream_set_timeout($this->fp, (int)$this->c['timeout']);
    }

    private function hello(): void
    {
        $name = preg_replace('/[^A-Za-z0-9.\-]/', '', $_SERVER['SERVER_NAME'] ?? 'localhost') ?: 'localhost';
        $this->cmd('EHLO ' . $name, 250);
    }

    private function cmd(string $line, $ok): string
    {
        $this->write($line);
        return $this->expect($ok);
    }

    private function write(string $data): void
    {
        if (@fwrite($this->fp, $data . "\r\n") === false) { throw new RuntimeException('Conexion SMTP interrumpida.'); }
    }

    /** Lee una respuesta (posiblemente multilinea) y verifica el codigo. */
    private function expect($ok): string
    {
        $ok = (array)$ok;
        $reply = '';
        while (($line = fgets($this->fp, 1024)) !== false) {
            $reply .= $line;
            if (strlen($line) < 4 || $line[3] === ' ') { break; }
        }
        $code = (int)substr($reply, 0, 3);
        if ($reply === '' || !in_array($code, $ok, true)) {
            throw new RuntimeException('SMTP respondio: ' . trim($reply ?: 'sin respuesta'));
        }
        return $reply;
    }
}
