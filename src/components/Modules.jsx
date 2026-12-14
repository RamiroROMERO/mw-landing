import { useState } from 'react';
import { pageByKey } from '../seo/pages.js';
import { icons, CATS } from './moduleVisuals.jsx';

const modules = [
  ['invoice', 'finance', 'Ventas y facturación', 'Vende más rápido y cobra a tiempo, con cada venta registrada al instante.', 'Facturación ágil y cobros'],
  ['box', 'operation', 'Inventario', 'Compra lo justo, evita agotados y sabe siempre qué tienes en cada bodega.', 'Multi-bodega y existencias'],
  ['book', 'finance', 'Contabilidad', 'Cierra el mes más rápido: tus operaciones se contabilizan solas.', 'Asientos y cierres ágiles'],
  ['bank', 'finance', 'Bancos', 'Concilia en minutos y ten claro cuánto dinero realmente tienes.', 'Conciliación y liquidez'],
  ['tax', 'finance', 'Impuestos', 'Presenta tu declaración con todo listo, sin correr a última hora.', 'Cumplimiento fiscal al día'],
  ['crane', 'operation', 'Proyectos y obras', 'Entérate a tiempo si una obra se pasa del presupuesto y cuánto estás ganando.', 'Presupuestos y rentabilidad'],
  ['restaurant', 'industry', 'Restaurante', 'Atiende más mesas con menos errores: pedidos a cocina al instante y recetas que cuidan tu inventario.', 'Mesas, cocina y propinas'],
  ['hospital', 'industry', 'Hospital y clínicas', 'Factura cada atención completa, sin perder consumos ni honorarios en el camino.', 'Pacientes y honorarios'],
  ['people', 'industry', 'Recursos Humanos', 'Paga la planilla a tiempo y sin errores, con todo tu personal al día.', 'Planillas y personal'],
  ['assets', 'industry', 'Activos fijos', 'Sabe qué tienes, quién lo usa y cuánto vale hoy.', 'Depreciación al día'],
  ['crm', 'finance', 'Clientes y ventas (CRM)', 'Conoce a tus clientes, no pierdas oportunidades y cobra a tiempo.', 'Clientes y oportunidades'],
  ['shield', 'control', 'Seguridad y control', 'Cada quien accede solo a lo suyo y siempre sabes quién hizo qué.', 'Permisos y bitácora'],
];

// Titulo de la tarjeta -> pagina del modulo (enlace interno para SEO).
const pageByTitle = {
  'Ventas y facturación': 'facturacion',
  'Inventario': 'inventario',
  'Contabilidad': 'contabilidad',
  'Bancos': 'bancos',
  'Impuestos': 'impuestos',
  'Proyectos y obras': 'proyectos',
  'Restaurante': 'restaurante',
  'Hospital y clínicas': 'hospital',
  'Recursos Humanos': 'rrhh',
  'Activos fijos': 'activos',
};

const filters = [['all', 'Todos'], ...Object.entries(CATS).map(([k, v]) => [k, v.label])];

export default function Modules() {
  const [filter, setFilter] = useState('all');
  const visible = modules.filter((m) => filter === 'all' || m[1] === filter);

  const askDemo = (name) => {
    window.dispatchEvent(new CustomEvent('mw-demo', { detail: name }));
  };

  return (
    <section id="modulos" className="mx-auto max-w-6xl px-5 py-20">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-600" /> Suite empresarial modular • Multiwork
          </span>
          <h2 className="mt-5 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
            Lo esencial de cada módulo, directo al punto
          </h2>
          <p className="mt-3 text-slate-500">
            Centraliza ventas, finanzas, inventarios y operaciones especializadas en una plataforma clara, rápida y diseñada para crecer con tu empresa.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-3 rounded-2xl border border-blue-100 bg-blue-50/50 px-4 py-3">
          <span className="h-9 w-9 rounded-xl bg-blue-100/70" aria-hidden="true" />
          <span className="text-xs">
            <span className="block text-slate-400">Mostrando</span>
            <span className="block font-bold text-slate-800">{visible.length} módulos disponibles</span>
          </span>
        </div>
      </div>

      <hr className="mt-8 border-slate-100" />

      <div role="tablist" className="mt-6 flex flex-wrap gap-2.5">
        {filters.map(([key, label]) => {
          const active = filter === key;
          const count = key === 'all' ? modules.length : modules.filter((m) => m[1] === key).length;
          return (
            <button
              key={key}
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(key)}
              className={
                'flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ' +
                (active ? 'bg-slate-900 text-white shadow' : 'bg-slate-100 text-slate-600 hover:bg-slate-200')
              }
            >
              {label}
              {key === 'all' && (
                <span className={'rounded-md px-1.5 py-0.5 text-xs ' + (active ? 'bg-white/15' : 'bg-slate-200')}>{count}</span>
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map(([icon, cat, title, text, tagline]) => (
          <article key={title} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-lg">
            <div className="flex items-start justify-between gap-3">
              <span className={'flex h-12 w-12 items-center justify-center rounded-xl ' + CATS[cat].icon}>{icons[icon]}</span>
              <span className={'rounded-full px-3 py-1 text-[11px] font-semibold ring-1 ' + CATS[cat].chip}>{CATS[cat].label}</span>
            </div>
            <h3 className="mt-5 text-lg font-bold text-slate-900">{title}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-500">{text}</p>
            <div className="mt-5 border-t border-slate-100 pt-4 text-xs">
              <p className="mb-2 text-slate-400">{tagline}</p>
              <span className="flex items-center justify-between gap-4 whitespace-nowrap">
                {pageByTitle[title] && (
                  <a href={pageByKey[pageByTitle[title]].path} className="font-semibold text-slate-600 hover:text-blue-700">
                    Conocer más
                  </a>
                )}
                <a href="#contacto" onClick={() => askDemo(title)} className="font-bold text-blue-600 hover:text-blue-800">
                  Ver en demo →
                </a>
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
