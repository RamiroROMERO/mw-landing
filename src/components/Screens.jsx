import { useEffect, useState } from 'react';
import { imageSize } from '../seo/pages.js';

const Ic = ({ children }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
    {children}
  </svg>
);
const icons = {
  chart: <Ic><path d="M4 4v16h16" /><path d="m8 15 4-4 3 3 5-6" /></Ic>,
  pos: <Ic><rect x="5" y="3" width="14" height="6" rx="1" /><path d="M4 13h16v7a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-7ZM8 16h2M12 16h2M16 16h.01" /></Ic>,
  box: <Ic><path d="m12 3 8 4.500v9L12 21l-8-4.500v-9L12 3Z" /><path d="m4 7.500 8 4.500 8-4.500M12 12v9" /></Ic>,
  people: <Ic><circle cx="9" cy="8" r="3.500" /><path d="M2.500 20c0-3.500 3-5.500 6.500-5.500S15.500 16.500 15.500 20M16 4.500a3.500 3.500 0 0 1 0 7M18 15c2 .7 3.500 2.300 3.500 5" /></Ic>,
  hospital: <Ic><rect x="4" y="5" width="16" height="16" rx="2" /><path d="M12 9v8M8 13h8M9 5V3h6v2" /></Ic>,
};

const screens = [
  {
    id: 'ventas',
    icon: 'chart',
    tab: 'Dashboard de ventas',
    short: 'Métricas en tiempo real, utilidad y comparativas.',
    path: 'dashboards/ventas',
    title: 'Ve cómo va tu negocio en segundos',
    text: 'Sabe cuánto vendes y cuánto ganas, y descubre qué productos, clientes y días te dejan más.',
    src: '/screens/dashboard-ventas.png',
    alt: 'Dashboard de ventas de Multiwork',
  },
  {
    id: 'pos',
    icon: 'pos',
    tab: 'Punto de venta',
    short: 'Facturación rápida, múltiples pagos y caja al instante.',
    path: 'facturacion/punto-de-venta',
    title: 'Cobra más rápido, sin errores',
    text: 'Cada venta actualiza sola tu inventario, tus impuestos y tu caja. Nada que cuadrar al final del día.',
    src: '/screens/punto-de-venta.png',
    alt: 'Punto de venta de Multiwork',
  },
  {
    id: 'inventario',
    icon: 'box',
    tab: 'Inventario',
    short: 'Control por bodega, alertas de mínimos y costos.',
    path: 'inventarios/panel',
    title: 'Compra a tiempo, vende sin quedarte corto',
    text: 'Conoce el valor de tu inventario y recibe avisos antes de que se agote lo que más vendes.',
    src: '/screens/inventario-panel.png',
    alt: 'Panel de inventarios de Multiwork',
  },
  {
    id: 'rrhh',
    icon: 'people',
    tab: 'Recursos Humanos',
    short: 'Personal, planillas y proyectos en un solo panel.',
    path: 'rrhh/panel',
    title: 'Tu equipo y tu planilla, siempre al día',
    text: 'Mira cuántas personas trabajan contigo, cuántas entran y salen cada mes y cuánto pagas en cada quincena, sin hojas sueltas.',
    src: '/screens/rrhh-panel.png',
    alt: 'Panel de recursos humanos de Multiwork',
  },
  {
    id: 'clinicas',
    icon: 'hospital',
    tab: 'Clínicas',
    short: 'Pacientes, atenciones y honorarios conectados.',
    path: 'hospital/panel',
    title: 'Cada atención, del expediente a la factura',
    text: 'Lleva a tus pacientes, atenciones y hospitalizaciones en un solo lugar, con los honorarios de tus especialistas y la facturación conectados.',
    src: '/screens/clinicas-panel.png',
    alt: 'Panel del hospital de Multiwork',
  },
];

export default function Screens() {
  const [active, setActive] = useState(screens[0].id);
  const [zoom, setZoom] = useState(false);
  const current = screens.find((s) => s.id === active);

  useEffect(() => {
    if (!zoom) return undefined;
    const onKey = (e) => e.key === 'Escape' && setZoom(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoom]);

  return (
    <section id="sistema" className="relative -mt-28 bg-[linear-gradient(to_bottom,transparent_7rem,#f8fafc_7rem)] px-5 pb-20">
      <div className="mx-auto max-w-6xl rounded-3xl border border-slate-200 bg-white px-5 py-12 shadow-sm sm:px-10">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wide text-blue-700">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-500" /> Vista previa
          </span>
          <h2 className="mt-5 text-4xl font-extrabold text-slate-900">Así se ve Multiwork</h2>
          <p className="mt-2 text-slate-500">Así de claro y simple se ve tu día a día.</p>
        </div>

        <div role="tablist" className="mt-8 flex flex-wrap justify-center gap-4">
          {screens.map((s) => {
            const on = s.id === active;
            return (
              <button
                key={s.id}
                role="tab"
                aria-selected={on}
                onClick={() => setActive(s.id)}
                className={
                  'flex w-full items-start gap-3 rounded-2xl border p-4 text-left transition sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.7rem)] ' +
                  (on
                    ? 'border-transparent bg-gradient-to-br from-[#1e4fd8] to-[#312e81] text-white shadow-lg shadow-indigo-500/30'
                    : 'border-slate-200 bg-slate-50/60 text-slate-800 hover:border-blue-200 hover:bg-white')
                }
              >
                <span className={'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ' + (on ? 'bg-white/20 text-white' : 'bg-blue-50 text-blue-600')}>
                  {icons[s.icon]}
                </span>
                <span>
                  <span className="block text-sm font-bold">{s.tab}</span>
                  <span className={'mt-1 block text-xs leading-relaxed ' + (on ? 'text-blue-100' : 'text-slate-500')}>{s.short}</span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-xl">
          <div className="flex items-center gap-3 border-b border-slate-200 bg-slate-100 px-4 py-2.5">
            <span className="flex gap-1.5">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            </span>
            <span className="mx-auto hidden min-w-0 max-w-md flex-1 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs text-slate-600 sm:flex">
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-3 w-3 shrink-0 text-emerald-600" aria-hidden="true"><path d="M7 10V8a5 5 0 0 1 10 0v2h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1h1Zm2 0h6V8a3 3 0 0 0-6 0v2Z" /></svg>
              <span className="min-w-0 flex-1 truncate">https://app.multiwork.hn/{current.path}</span>
              <span className="shrink-0 rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-semibold text-blue-600">Vista previa</span>
            </span>
            <button
              type="button"
              onClick={() => setZoom(true)}
              className="ml-auto flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 sm:ml-0"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></svg>
              Ampliar
            </button>
          </div>
          <img src={current.src} alt={current.alt} width={imageSize(current.src)[0]} height={imageSize(current.src)[1]} className="h-auto w-full" loading="lazy" />
        </div>

        <div className="mx-auto mt-6 max-w-2xl text-center">
          <h3 className="text-xl font-semibold text-slate-900">{current.title}</h3>
          <p className="mt-2 text-slate-600">{current.text}</p>
        </div>
      </div>

      {zoom && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
          onClick={() => setZoom(false)}
          className="fixed inset-0 z-50 flex cursor-zoom-out items-center justify-center bg-slate-900/80 p-4 backdrop-blur-sm"
        >
          <button type="button" onClick={() => setZoom(false)} aria-label="Cerrar" className="absolute right-5 top-5 rounded-full bg-white/10 px-3 py-1 text-lg font-bold text-white hover:bg-white/20">
            ✕
          </button>
          <img src={current.src} alt={current.alt} width={imageSize(current.src)[0]} height={imageSize(current.src)[1]} className="max-h-full max-w-full rounded-xl shadow-2xl" />
        </div>
      )}
    </section>
  );
}
