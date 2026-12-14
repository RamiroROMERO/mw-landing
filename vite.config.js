import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import fs from 'node:fs';

// En desarrollo el formulario necesita PHP: `npm run dev:php` levanta contact.php en el puerto 8089
// y Vite le reenvia las peticiones. En produccion no hace falta nada de esto.
const php = { '/contact.php': { target: 'http://127.0.0.1:8089', changeOrigin: false } };

// El build copia public/ tal cual; esto evita que viajen a produccion los contactos guardados en pruebas
// o una configuracion con credenciales (config.php se crea directamente en el servidor).
const stripPrivate = () => ({
  name: 'strip-private-files',
  closeBundle() {
    for (const f of ['config.php', 'leads/leads.jsonl']) fs.rmSync('dist/' + f, { force: true });
  },
});

// El sitio vive en la raiz de evcode.cloud y hay paginas en subcarpetas: rutas absolutas.
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss(), stripPrivate()],
  build: { outDir: 'dist' },
  server: { proxy: php },
  preview: { proxy: php },
});
