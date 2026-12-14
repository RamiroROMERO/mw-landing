import { useState } from 'react';
import { moduleDetails } from '../modulesData.js';
import { icons, CATS } from './moduleVisuals.jsx';

const Check = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="h-3 w-3" aria-hidden="true">
    <path d="m5 12 5 5 9-10" />
  </svg>
);

export default function ModuleDetails() {
  const [active, setActive] = useState(moduleDetails[0].id);
  const current = moduleDetails.find((m) => m.id === active);
  const cat = CATS[current.cat];

  const askDemo = () => window.dispatchEvent(new CustomEvent('mw-demo', { detail: current.name }));

  return (
    <section id="funciones" className="mx-auto max-w-6xl px-5 py-20">
      <div className="max-w-2xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
          <span className="h-1.5 w-1.5 rounded-full bg-blue-600" /> Funciones por módulo
        </span>
        <h2 className="mt-5 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
          Descubre qué puedes hacer con cada módulo
        </h2>
        <p className="mt-3 text-slate-500">
          Elige un módulo y conoce, una por una, las funciones que te ahorran tiempo.
        </p>
      </div>

      <hr className="mt-8 border-slate-100" />

      <div className="mt-8 grid gap-6 lg:grid-cols-[300px_1fr]">
        <div role="tablist" aria-orientation="vertical" className="-mx-5 flex gap-3 overflow-x-auto px-5 pb-2 lg:mx-0 lg:flex-col lg:gap-2.5 lg:overflow-visible lg:px-0 lg:pb-0">
          {moduleDetails.map((m) => {
            const on = m.id === active;
            return (
              <button
                key={m.id}
                role="tab"
                aria-selected={on}
                onClick={() => setActive(m.id)}
                className={
                  'flex shrink-0 items-center gap-3 rounded-2xl border p-3 text-left transition lg:w-full ' +
                  (on
                    ? 'border-transparent bg-gradient-to-br from-[#1e4fd8] to-[#312e81] text-white shadow-lg shadow-indigo-500/30'
                    : 'border-slate-200 bg-white text-slate-800 hover:border-blue-200 hover:shadow-md')
                }
              >
                <span className={'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ' + (on ? 'bg-white/20 text-white' : CATS[m.cat].icon)}>
                  {icons[m.icon]}
                </span>
                <span className="min-w-0">
                  <span className="block whitespace-nowrap text-sm font-bold lg:whitespace-normal">{m.name}</span>
                  <span className={'hidden text-xs lg:block ' + (on ? 'text-blue-100' : 'text-slate-400')}>{m.tagline}</span>
                </span>
              </button>
            );
          })}
        </div>

        <article role="tabpanel" className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <span className={'flex h-14 w-14 items-center justify-center rounded-2xl ' + cat.icon}>{icons[current.icon]}</span>
            <span className={'rounded-full px-3 py-1 text-[11px] font-semibold ring-1 ' + cat.chip}>{cat.label}</span>
          </div>
          <h3 className="mt-5 text-2xl font-extrabold text-slate-900">{current.name}</h3>
          <p className="mt-2 text-slate-500">{current.intro}</p>

          <ul className="mt-6 grid gap-x-6 gap-y-4 border-t border-slate-100 pt-6 sm:grid-cols-2">
            {current.features.map((f) => (
              <li key={f} className="flex gap-3 text-sm leading-relaxed text-slate-700">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600 ring-1 ring-blue-100">
                  <Check />
                </span>
                {f}
              </li>
            ))}
          </ul>

          {current.image && (
            <img src={current.image} alt={current.name} className="mt-8 w-full rounded-xl border border-slate-200 shadow" loading="lazy" />
          )}

          <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-slate-100 pt-5 sm:flex-row sm:items-center">
            <span className="text-xs text-slate-400">{current.tagline}</span>
            <a
              href="#contacto"
              onClick={askDemo}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#1e4fd8] to-[#4338ca] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-500/30 transition hover:brightness-110"
            >
              Ver demo de {current.name} →
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
