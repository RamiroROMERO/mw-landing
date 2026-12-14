import { contentPages } from '../seo/pages.js';

const suggested = contentPages.filter((p) => ['facturacion-electronica', 'facturacion-inventario-contabilidad', 'inventario', 'contabilidad'].includes(p.key));

export default function NotFoundPage() {
  return (
    <section className="hero-bg relative overflow-hidden pb-24 pt-20 text-white">
      <div className="relative mx-auto max-w-3xl px-5 text-center">
        <p className="text-8xl font-extrabold text-sky-400 sm:text-9xl">404</p>
        <h1 className="mt-4 text-3xl font-extrabold sm:text-4xl">No encontramos esa página</h1>
        <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-slate-300">
          Puede que la dirección esté mal escrita o que la página haya cambiado de lugar. Vuelve al inicio o entra a alguna de estas guías.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a href="/" className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#4f46e5] px-7 py-4 font-bold text-white shadow-xl shadow-blue-600/40 transition hover:brightness-110">
            Ir al inicio →
          </a>
          <a href="/#contacto" className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-7 py-4 font-bold text-white transition hover:bg-white/10">
            Solicitar una demostración
          </a>
        </div>
        <ul className="mt-12 grid gap-3 text-left sm:grid-cols-2">
          {suggested.map((p) => (
            <li key={p.key}>
              <a href={p.path} className="block rounded-2xl border border-white/10 bg-white/[0.05] p-4 transition hover:bg-white/10">
                <span className="text-[11px] font-bold uppercase tracking-wider text-sky-300">{p.kicker}</span>
                <span className="mt-1 block font-bold text-white">{p.short}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
