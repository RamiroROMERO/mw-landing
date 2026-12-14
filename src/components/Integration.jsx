const flow = [
  ['Facturas', 'CAI, ISV y descuentos al instante'],
  ['Inventario', 'Sale de la bodega correcta'],
  ['Contabilidad', 'Partida cuadrada al centavo'],
  ['Cobros', 'Caja, banco o cuentas por cobrar'],
  ['Reportes SAR', 'Libros listos para declarar'],
];

export default function Integration() {
  return (
    <section id="integracion" className="mx-auto max-w-6xl px-5 py-20">
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
          Ventas · Inventario · Contabilidad
        </span>
        <h2 className="mt-5 text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl">
          Factura una vez: inventario y contabilidad se actualizan en el mismo momento
        </h2>
        <p className="mt-3 text-slate-500">
          Sin doble digitación ni cuadres a fin de mes. Y con tu facturación lista para cumplir con el SAR hoy y adaptarse a la factura electrónica cuando se publique su normativa técnica.
        </p>
      </div>

      <ol className="mt-10 grid gap-4 md:grid-cols-5">
        {flow.map(([t, d], i) => (
          <li key={t} className="relative rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-r from-[#2563eb] to-[#4f46e5] text-sm font-extrabold text-white">{i + 1}</span>
            <h3 className="mt-3 font-bold text-slate-900">{t}</h3>
            <p className="mt-1 text-sm text-slate-600">{d}</p>
          </li>
        ))}
      </ol>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <a href="/facturacion-inventario-contabilidad/" className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-blue-300 hover:shadow-md">
          <p className="text-xs font-bold uppercase tracking-wider text-blue-600">Todo conectado</p>
          <h3 className="mt-2 text-lg font-bold text-slate-900">Cómo se integran facturación, inventario y contabilidad →</h3>
          <p className="mt-1 text-sm text-slate-500">Qué ocurre exactamente cuando emites una factura, una compra o una nota de crédito.</p>
        </a>
        <a href="/facturacion-electronica-honduras/" className="rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-blue-300 hover:shadow-md">
          <p className="text-xs font-bold uppercase tracking-wider text-blue-600">Normativa del SAR</p>
          <h3 className="mt-2 text-lg font-bold text-slate-900">Facturación electrónica en Honduras: qué cambia y cómo prepararte →</h3>
          <p className="mt-1 text-sm text-slate-500">Acuerdo 739-2026, fechas conocidas y lo que Multiwork hace hoy por tu cumplimiento.</p>
        </a>
      </div>
    </section>
  );
}
