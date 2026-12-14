const modules = [
  ['🧾', 'Facturación y POS', 'Facturas fiscales, cotizaciones, notas de crédito y débito, punto de venta con cierres de caja y cuentas por cobrar.'],
  ['📦', 'Inventario', 'Catálogo de productos, compras, kardex, requisiciones, traslados, ajustes y reportes de existencias.'],
  ['📒', 'Contabilidad', 'Partidas, libros diario y mayor, balances, estado de resultado, cierres y centros de costo.'],
  ['🏦', 'Bancos', 'Cheques, transferencias, depósitos, conciliación bancaria e importación de estados de cuenta.'],
  ['🏛️', 'Impuestos', 'Libros de compras y ventas para la declaración, comprobantes de retención y reportes fiscales.'],
  ['🏗️', 'Proyectos', 'Presupuesto por rubro, estimaciones, órdenes de cambio y control de costos de obra.'],
  ['🍽️', 'Restaurante', 'Mesas, comandas a cocina, domicilios, propinas, recetas y programa de lealtad.'],
  ['🏥', 'Hospital', 'Expedientes, eventos y hospitalizaciones, honorarios de especialistas y facturación al paciente o aseguradora.'],
  ['👥', 'Recursos Humanos', 'Empleados, planillas, vacaciones, permisos, incapacidades y préstamos.'],
  ['🏢', 'Activos Fijos', 'Registro, asignación a responsables y depreciación mensual con su partida contable.'],
  ['🤝', 'CRM', 'Vista 360 del cliente, cobranza asistida, pipeline de ventas y recordatorios.'],
  ['🔐', 'Seguridad', 'Roles y permisos por pantalla, historial de cambios y adjuntos de documentos en la nube.'],
];

export default function Modules() {
  return (
    <section id="modulos" className="mx-auto max-w-6xl px-5 py-20">
      <h2 className="text-center text-3xl font-bold text-slate-900">Un módulo para cada área de tu negocio</h2>
      <p className="mx-auto mt-3 max-w-2xl text-center text-slate-600">
        Activa solo lo que necesitas. Todos los módulos comparten la misma información.
      </p>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {modules.map(([icon, title, text]) => (
          <article key={title} className="rounded-xl border border-slate-200 p-6 transition hover:border-brand-500 hover:shadow-md">
            <div className="text-3xl">{icon}</div>
            <h3 className="mt-3 text-lg font-semibold text-slate-900">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
