const stats = [
  ['12+', 'módulos integrados'],
  ['1', 'sistema, una sola base de datos'],
  ['100%', 'en la nube, desde cualquier equipo'],
];

export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-brand-50 to-white">
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-20 text-center">
        <span className="rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-700">
          ERP para empresas en Honduras
        </span>
        <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold leading-tight text-slate-900 sm:text-5xl">
          Toda tu empresa en un solo sistema
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-600">
          Facturación, inventario, contabilidad, bancos, impuestos y planillas conectados entre sí.
          Cada venta, compra y pago queda registrado y contabilizado sin doble digitación.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href="#contacto" className="rounded-lg bg-brand-600 px-6 py-3 font-semibold text-white shadow hover:bg-brand-700">
            Solicitar una demostración
          </a>
          <a href="#modulos" className="rounded-lg border border-slate-300 px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50">
            Ver módulos
          </a>
        </div>
        <dl className="mx-auto mt-14 grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-3">
          {stats.map(([value, label]) => (
            <div key={label}>
              <dt className="text-3xl font-extrabold text-brand-700">{value}</dt>
              <dd className="mt-1 text-sm text-slate-500">{label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
