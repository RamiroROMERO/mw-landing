# mw-landing

Landing page de Multiwork para **evcode.cloud**. React + Tailwind CSS (Vite). En producción es un sitio estático
(`index.html` + `assets/`) con un formulario de contacto en PHP (`contact.php`).

## Desarrollo
```
npm install
npm run dev          # sitio en http://localhost:5173
npm run dev:php      # (otra terminal) PHP en el 8089; Vite le reenvia /contact.php
```
`dev:php` necesita PHP en el PATH. Sin él, la landing se ve igual pero el formulario no podrá enviar.
Sin `config.php`/`mw-config.php`, `contact.php` usa `mail()`, que en una PC local normalmente no funciona: para
probar el envío completo copia `public/config.example.php` a `public/config.php` y apunta `smtp` a un servidor
de pruebas (por ejemplo un SMTP falso en `127.0.0.1:2525` con `secure => ''`).

## Publicar en evcode.cloud
1. `npm run build` y sube el **contenido** de `dist/` a la raíz del dominio (`index.html`, `assets/`, imágenes,
   `contact.php`, `mailer.php`, `.htaccess`, `leads/`).
2. **Crea la configuración en el servidor** (no viaja en `dist/` ni en git, porque lleva la contraseña):
   copia `config.example.php` como `mw-config.php` **una carpeta arriba** de la pública (lo ideal) o como
   `config.php` junto a `contact.php`, y completa:
   - `smtp`: host, puerto, `secure` (`ssl` 465 / `tls` 587), usuario y contraseña de una cuenta de correo del
     dominio (en Hostinger: `contact@evcode.cloud`, `smtp.hostinger.com`, puerto 465, `ssl`).
   - `from`: **la misma cuenta** del SMTP (si no, Hotmail/Outlook lo manda a spam).
   - `to`: quién recibe los contactos.
3. Da permiso de escritura a `leads/` (ahí queda una copia de cada contacto en `leads.jsonl`, por si el correo falla).
   En Apache el `.htaccess` ya bloquea el acceso; en **Nginx** bloquea a mano `config.php`, `mailer.php` y `/leads/`.
4. Pruébalo: envía el formulario desde el sitio publicado y revisa el correo (y la carpeta de spam). Si el hosting
   publica SPF/DKIM para el dominio, mejor.
5. Si el sitio va detrás de Cloudflare u otro proxy, pon en `ip_header` la cabecera con la IP real
   (`HTTP_CF_CONNECTING_IP`); si no, el límite por IP vería a todos como una sola persona.

## SEO y páginas
`npm run build` genera, además del sitio, **un HTML estático por página** con su título, descripción, `canonical`,
Open Graph y datos estructurados (JSON-LD), más `sitemap.xml`, `robots.txt` y `404.html`. El contenido de las páginas
vive en `src/seo/pages.js`: para agregar una página basta con añadir una entrada ahí y volver a compilar.
- Páginas: inicio, facturación electrónica y SAR, facturación con inventario y contabilidad, y una por módulo.
- **Normativa del SAR:** el texto de `facturacion-electronica` refleja lo publicado a la fecha de `UPDATED_LABEL`
  (en `pages.js`). Revísalo y actualiza esa fecha cuando el SAR publique protocolos o fechas de obligatoriedad.
- Subir a producción: todo el contenido de `dist/` (incluidas las carpetas de cada página y `.htaccess`, que conecta el 404).
- Después de publicar: enviar `https://evcode.cloud/sitemap.xml` en Google Search Console y Bing Webmaster Tools.
- La imagen para compartir en redes es `public/og-image.png` (1200x630).

## Seguridad TLS/SSL
- **Correo (SMTP):** usa `secure => 'ssl'` (puerto 465) o `'tls'` (STARTTLS, 587). Siempre se verifica el certificado del
  servidor y se exige **TLS 1.2 o superior**; si el servidor no ofrece STARTTLS, el envío falla (no baja a texto plano).
  No se permite enviar usuario y contraseña sin cifrar a un servidor remoto.
- **Certificado a otro nombre:** muchos hostings usan un certificado a nombre del servidor y no de `mail.evcode.cloud`;
  si el envío falla con "conexión SSL no establecida", pon ese nombre en `smtp.peer_name` (no desactives `verify`).
  `smtp.cafile` es solo para una CA propia.
- **Sitio:** instala el certificado SSL del dominio y luego descomenta en `.htaccess` la redirección a HTTPS y
  `Strict-Transport-Security`. Con `require_https => true` el formulario rechaza envíos hechos por `http://`.
- **Pruebas hechas:** SSL directo, STARTTLS, CA desconocida, nombre que no coincide, servidor solo TLS 1.1, STARTTLS no
  ofrecido, SMTP sin cifrado hacia un host remoto y valores inválidos de `secure`: cada caso envía o rechaza como corresponde
  y ninguna contraseña viajó en claro.

## Cómo funciona el formulario
- El navegador valida nombre, correo y teléfono y muestra el error junto al campo; el servidor repite la validación.
- Antispam sin captcha: campo trampa oculto, tiempo mínimo de llenado, límite por IP (uno cada 30 s y 5 por hora),
  revisión del `Origin` y tope de enlaces en el mensaje. Los bots reciben "ok" sin que se envíe nada.
- El correo sale por SMTP autenticado (HTML + texto, UTF-8, `Reply-To` del cliente). Sin SMTP configurado usa `mail()`.
- Si el envío falla, el contacto queda igual en `leads/leads.jsonl` y la persona ve un aviso con enlace a WhatsApp.
