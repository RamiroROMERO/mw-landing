import { useState } from 'react';

const stats = [
  ['12', 'módulos que trabajan como uno solo'],
  ['1', 'sola captura para todo el sistema'],
  ['100%', 'en la nube: tu negocio, donde estés'],
];

const BASE = { sales: 1416948.87, invoices: 549, seats: 1098, stock: 1428, invoiceNo: 482 };
const SALE = 2450;
const fmt = (n) => n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const fmtInt = (n) => n.toLocaleString('en-US');

export default function Hero() {
  const [demo, setDemo] = useState({ ...BASE, sims: 0 });

  const simulate = () =>
    setDemo((d) => ({
      sales: d.sales + SALE,
      invoices: d.invoices + 1,
      seats: d.seats + 1,
      stock: d.stock - 1,
      invoiceNo: d.invoiceNo + 1,
      sims: d.sims + 1,
    }));

  // Formato de numero fiscal del SAR: establecimiento-punto de emision-tipo de documento-correlativo (8 digitos).
  const invoiceLabel = `000-001-01-${String(demo.invoiceNo).padStart(8, '0')}`;

  return (
    <section className="hero-bg relative overflow-hidden pb-44 pt-20 text-white">
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1fr_1.05fr]">
        {/* Texto */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-sky-200">
            <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-3 w-3" aria-hidden="true"><path d="M12 3 5 6v5c0 5 3 8 7 10 4-2 7-5 7-10V6l-7-3Z" /></svg>
            Tu empresa, bajo control
          </span>
          <h1 className="mt-6 text-5xl font-extrabold leading-[1.05] sm:text-6xl">
            Menos papeleo.
            <span className="block text-sky-400">Más control de tu negocio.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
            Ventas, inventario, contabilidad, bancos, impuestos y planillas en un solo lugar.{' '}
            <strong className="font-semibold text-white">Registras una vez y tu empresa se actualiza sola.</strong>
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#contacto"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#4f46e5] px-7 py-4 font-bold text-white shadow-xl shadow-blue-600/40 transition hover:brightness-110"
            >
              Quiero una demostración →
            </a>
            <a
              href="#sistema"
              className="inline-flex items-center justify-center gap-3 rounded-xl border border-white/15 bg-white/5 px-7 py-4 font-bold text-white transition hover:bg-white/10"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-500/30 text-[10px] text-sky-300">▶</span>
              Ver el sistema
            </a>
          </div>
          <dl className="mt-10 grid grid-cols-3 gap-3">
            {stats.map(([value, label]) => (
              <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <dt className="text-3xl font-extrabold">{value}</dt>
                <dd className="mt-1 text-[11px] leading-snug text-slate-400">{label}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Centro de comando */}
        <div className="relative pt-10 lg:pt-12">
          <div
            key={demo.sims}
            className={
              'z-10 flex items-center gap-3 rounded-2xl border border-emerald-400/25 bg-[#0f2a3a]/95 p-3.5 pr-5 shadow-xl backdrop-blur lg:absolute lg:-right-4 lg:-top-2 lg:max-w-[18rem] ' +
              (demo.sims > 0 ? 'toast-in' : '')
            }
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white">✓</span>
            <span className="text-xs">
              <span className="flex items-center gap-2 font-bold">
                Factura emitida
                <span className="rounded bg-emerald-400/20 px-1.5 py-0.5 text-[10px] text-emerald-300">Auto</span>
              </span>
              <span className="mt-0.5 block whitespace-nowrap font-mono text-[11px] font-semibold text-emerald-200">No. {invoiceLabel}</span>
              <span className="mt-0.5 block text-[11px] leading-snug text-slate-300">Inventario y Contabilidad actualizados automáticamente</span>
            </span>
          </div>

          <div className="relative mt-4 rounded-3xl border border-white/10 bg-[#0c1230]/85 shadow-2xl shadow-black/40 backdrop-blur lg:mt-8">
            <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3.5 text-xs font-semibold text-slate-200">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              <span className="ml-2">Centro de Comando • Multiwork</span>
            </div>

            <div className="p-5 sm:p-6">
              <div className="flex flex-wrap items-end justify-between gap-x-3 gap-y-3 xl:flex-nowrap">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Ventas consolidadas del mes</p>
                  <p className="mt-1 flex flex-wrap items-center gap-2 text-[1.65rem] font-extrabold leading-tight">
                    L {fmt(demo.sales)}
                    <span className="rounded-md bg-emerald-400/15 px-2 py-0.5 text-[11px] font-bold text-emerald-300">↗ +10.8%</span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={simulate}
                  className="flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-gradient-to-r from-[#0ea5e9] to-[#2563eb] px-3 py-2 text-[11px] font-bold text-white shadow-lg shadow-sky-500/30 transition hover:brightness-110 active:scale-95"
                >
                  ⚡ Simular 1 venta (+L {fmtInt(SALE)})
                </button>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-3 border-t border-white/10 pt-5">
                {[
                  ['Facturas', fmtInt(demo.invoices), 'SAR al día'],
                  ['Inventario', fmtInt(demo.stock), 'Auto-ajustado'],
                  ['Asientos', fmtInt(demo.seats), 'Contabilizado'],
                ].map(([label, value, note]) => (
                  <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
                    <p className="text-[11px] text-slate-400">{label}</p>
                    <p className="mt-1 text-xl font-extrabold">{value}</p>
                    <p className="mt-1 text-[10px] font-semibold text-sky-300">{note}</p>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-2xl border border-white/10 bg-[#080d24]/80 p-4">
                <div className="flex items-center justify-between text-[11px] font-bold">
                  <span>Flujo de ingresos y utilidad en tiempo real</span>
                  <span className="text-sky-300">Margen 28.8%</span>
                </div>
                <svg viewBox="0 0 400 110" className="mt-2 h-28 w-full" role="img" aria-label="Gráfica de ingresos y utilidad">
                  <defs>
                    <linearGradient id="heroArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path d="M20 95H390" stroke="#ffffff" strokeOpacity="0.08" />
                  <path d="M20 70H390" stroke="#ffffff" strokeOpacity="0.05" />
                  <path d="M20 45H390" stroke="#ffffff" strokeOpacity="0.05" />
                  <path d="M30 92 L110 78 L170 88 L230 55 L290 60 L340 40 L360 36 L360 100 L30 100 Z" fill="url(#heroArea)" />
                  <path d="M30 98 L110 86 L170 90 L230 66 L290 70 L340 58 L360 52" fill="none" stroke="#94a3b8" strokeOpacity="0.5" strokeWidth="1.5" strokeDasharray="4 4" />
                  <path d="M30 92 L110 78 L170 88 L230 55 L290 60 L340 40 L360 36" fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
                  <circle cx="230" cy="55" r="3" fill="#38bdf8" />
                  <circle cx="340" cy="40" r="3" fill="#38bdf8" />
                  <circle cx="360" cy="36" r="4.5" fill="#fff" stroke="#38bdf8" strokeWidth="2" />
                </svg>
              </div>
            </div>
          </div>

          <div className="relative z-10 mt-3 flex items-center gap-3 rounded-2xl border border-white/10 bg-[#101a3d]/95 p-3.5 pr-6 shadow-xl backdrop-blur lg:absolute lg:-bottom-6 lg:-left-6 lg:mt-0 lg:w-max">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-500/25 text-sky-300">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true"><path d="M3 10 12 4l9 6M5 10v8M9.500 10v8M14.500 10v8M19 10v8M3 20h18" /></svg>
            </span>
            <span className="text-xs">
              <span className="block font-bold">Conciliación Bancaria</span>
              <span className="block text-[11px] text-slate-300">Cuadrado en 12 segundos • Cero diferencias</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
