import { phones, email } from '../contactInfo.js';
import { contentPages } from '../seo/pages.js';

const flagship = contentPages.filter((p) => ['facturacion-electronica', 'facturacion-inventario-contabilidad'].includes(p.key));
const modules = contentPages.filter((p) => p.moduleId);

export default function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-slate-50/60 pb-8 pt-12 text-sm text-slate-500">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1.4fr]">
          <div>
            <img src="/mw-logo.png" alt="Multiwork" width="40" height="40" className="mb-3 h-10 w-auto" />
            <p className="max-w-xs leading-relaxed">
              ERP para empresas en Honduras: facturación, inventario, contabilidad, bancos, impuestos y planillas en un solo sistema.
            </p>
            <div className="mt-4 space-y-1">
              {phones.map((p) => (
                <a key={p.href} href={p.href} className="block hover:text-blue-700">{p.label}</a>
              ))}
              <a href={`mailto:${email}`} className="block hover:text-blue-700">{email}</a>
            </div>
          </div>

          <nav aria-label="Guías">
            <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">Guías</h2>
            <ul className="space-y-2">
              {flagship.map((p) => (
                <li key={p.key}><a href={p.path} className="hover:text-blue-700">{p.short}</a></li>
              ))}
              <li><a href="/#modulos" className="hover:text-blue-700">Todos los módulos</a></li>
              <li><a href="/#contacto" className="hover:text-blue-700">Solicitar una demostración</a></li>
            </ul>
          </nav>

          <nav aria-label="Módulos">
            <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">Módulos</h2>
            <ul className="grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
              {modules.map((p) => (
                <li key={p.key}><a href={p.path} className="hover:text-blue-700">{p.short}</a></li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="mt-10 border-t border-slate-200 pt-6 text-center">
          © {new Date().getFullYear()} Multiwork · evcode.cloud
          <span className="mx-2 text-slate-300" aria-hidden="true">·</span>
          Un producto de{' '}
          <a href="https://agenciaecode.com/" className="font-medium text-slate-600 underline-offset-2 hover:text-blue-700 hover:underline">
            Evolution Code &amp; Design
          </a>
        </p>
      </div>
    </footer>
  );
}
