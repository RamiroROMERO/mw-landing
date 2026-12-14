import { pageByKey, UPDATED_LABEL, imageSize } from '../seo/pages.js';
import { whatsapp } from '../contactInfo.js';

function Section({ s }) {
  const title = <h2 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">{s.title}</h2>;

  if (s.type === 'timeline') {
    return (
      <section className="py-10">
        {title}
        {s.intro && <p className="mt-3 max-w-3xl text-slate-500">{s.intro}</p>}
        <ol className="mt-8 space-y-0 border-l-2 border-blue-100 pl-6">
          {s.items.map((it) => (
            <li key={it.t} className="relative pb-8 last:pb-0">
              <span className="absolute -left-[33px] top-1 h-4 w-4 rounded-full border-4 border-white bg-blue-600 shadow" aria-hidden="true" />
              <p className="text-xs font-bold uppercase tracking-wider text-blue-600">{it.date}</p>
              <h3 className="mt-1 text-lg font-bold text-slate-900">{it.t}</h3>
              <p className="mt-1 max-w-3xl text-slate-600">{it.d}</p>
            </li>
          ))}
        </ol>
      </section>
    );
  }

  if (s.type === 'cards') {
    return (
      <section className="py-10">
        {title}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {s.items.map((it) => (
            <article key={it.t} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="font-bold text-slate-900">{it.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{it.d}</p>
            </article>
          ))}
        </div>
      </section>
    );
  }

  if (s.type === 'steps') {
    return (
      <section className="py-10">
        {title}
        <ol className="mt-6 grid gap-4 md:grid-cols-5">
          {s.items.map((it, i) => (
            <li key={it.t} className="relative rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-r from-[#2563eb] to-[#4f46e5] text-sm font-extrabold text-white">{i + 1}</span>
              <h3 className="mt-3 font-bold text-slate-900">{it.t}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{it.d}</p>
            </li>
          ))}
        </ol>
      </section>
    );
  }

  if (s.type === 'compare') {
    return (
      <section className="py-10">
        {title}
        <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full min-w-[34rem] text-left text-sm">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                {s.columns.map((c, i) => (
                  <th key={i} scope="col" className="px-4 py-3 font-bold">{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {s.rows.map((r) => (
                <tr key={r[0]} className="border-t border-slate-100">
                  <th scope="row" className="px-4 py-3 font-semibold text-slate-900">{r[0]}</th>
                  {r.slice(1).map((c, i) => (
                    <td key={i} className="px-4 py-3 text-slate-600">{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    );
  }

  if (s.type === 'text') {
    return (
      <section className="py-10">
        {title}
        <div className="mt-4 max-w-3xl space-y-4 leading-relaxed text-slate-600">
          {s.paragraphs.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
        </div>
      </section>
    );
  }

  // list
  return (
    <section className="py-10">
      {title}
      <ul className="mt-6 grid gap-3 md:grid-cols-2">
        {s.items.map((it) => (
          <li key={it} className="flex gap-3 rounded-xl border border-slate-200 bg-white p-4 text-slate-700">
            <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 flex-none text-emerald-500" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="m5 12 5 5 9-10" strokeLinecap="round" strokeLinejoin="round" /></svg>
            <span className="text-sm leading-relaxed">{it}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function ContentPage({ page }) {
  const related = (page.related || []).map((k) => pageByKey[k]).filter(Boolean);

  return (
    <>
      {/* Portada oscura con el mismo estilo del inicio */}
      <section className="hero-bg relative overflow-hidden pb-16 pt-12 text-white">
        <div className="relative mx-auto max-w-6xl px-5">
          <nav aria-label="Migas de pan" className="text-sm text-slate-400">
            <a href="/" className="hover:text-white">Inicio</a>
            <span className="mx-2">/</span>
            <span className="text-slate-200">{page.breadcrumb}</span>
          </nav>
          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-sky-200">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-400" /> {page.kicker}
              </span>
              <h1 className="mt-5 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-[2.6rem]">{page.h1}</h1>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">{page.lead}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="#contacto" className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#4f46e5] px-7 py-4 font-bold text-white shadow-xl shadow-blue-600/40 transition hover:brightness-110">
                  Quiero una demostración →
                </a>
                <a href={whatsapp.href} className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-7 py-4 font-bold text-white transition hover:bg-white/10">
                  Escribir por WhatsApp
                </a>
              </div>
            </div>
            <figure className="overflow-hidden rounded-2xl border border-white/10 bg-[#141a30] shadow-2xl shadow-black/40">
              <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" /><span className="h-2.5 w-2.5 rounded-full bg-amber-400" /><span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </div>
              <img src={page.image} alt={page.imageAlt} width={imageSize(page.image)[0]} height={imageSize(page.image)[1]} loading="eager" fetchPriority="high" className="w-full" />
            </figure>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5">
        <p className="pt-6 text-xs text-slate-400">Actualizado el {UPDATED_LABEL}</p>
        {page.sections.map((s) => <Section key={s.title} s={s} />)}

        {page.disclaimer && (
          <p className="my-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900">{page.disclaimer}</p>
        )}

        <section className="py-10" aria-labelledby="faq-title">
          <h2 id="faq-title" className="text-2xl font-extrabold text-slate-900 sm:text-3xl">Preguntas frecuentes</h2>
          <div className="mt-6 space-y-3">
            {page.faq.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-slate-200 bg-white p-5 open:shadow-sm">
                <summary className="cursor-pointer list-none font-bold text-slate-900 marker:hidden">
                  <span className="mr-2 text-blue-600 group-open:hidden">+</span>
                  <span className="mr-2 hidden text-blue-600 group-open:inline">−</span>
                  {f.q}
                </summary>
                <p className="mt-3 leading-relaxed text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {related.length > 0 && (
          <section className="pb-10" aria-labelledby="related-title">
            <h2 id="related-title" className="text-2xl font-extrabold text-slate-900">También te puede interesar</h2>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {related.map((r) => (
                <a key={r.key} href={r.path} className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-blue-300 hover:shadow-md">
                  <p className="text-xs font-bold uppercase tracking-wider text-blue-600">{r.kicker}</p>
                  <p className="mt-2 font-bold text-slate-900">{r.short}</p>
                  <p className="mt-1 text-sm text-slate-500">{r.description}</p>
                </a>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
