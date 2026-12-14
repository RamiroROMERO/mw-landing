# mw-landing

Landing page de Multiwork para **evcode.cloud**. React + Tailwind CSS (Vite).

## Desarrollo
```
npm install
npm run dev
```
(El formulario llama a `contact.php`, que solo corre en un servidor con PHP; en desarrollo mostrará error al enviar.)

## Producción (sitio HTML/PHP)
```
npm run build
```
Sube el contenido de `dist/` a la raíz del dominio (`index.html`, `assets/`, `favicon.svg` y `contact.php`).
Los mensajes llegan a `DESTINO` (rromero.dev@hotmail.com). Verifica que `REMITENTE` sea una cuenta real del dominio (public/contact.php).
