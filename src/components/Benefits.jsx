const benefits = [
  ['Sin doble digitación', 'Una factura mueve el inventario, genera la cuenta por cobrar y arma la partida contable en el mismo momento.'],
  ['Pensado para Honduras', 'Documentos fiscales con CAI, ISV, retenciones, libros para la SAR, planillas con RAP, IHSS y 13° y 14° mes.'],
  ['Control y trazabilidad', 'Permisos por pantalla, períodos contables que se cierran y un historial de quién cambió qué y cuándo.'],
  ['En la nube', 'Trabaja desde la oficina, la sucursal o la casa. Sin servidores que mantener y con respaldos.'],
];

export default function Benefits() {
  return (
    <section id="ventajas" className="bg-brand-900 py-20 text-white">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="text-center text-3xl font-bold">¿Por qué Multiwork?</h2>
        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          {benefits.map(([title, text]) => (
            <div key={title} className="flex gap-4">
              <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent-500 font-bold">✓</div>
              <div>
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-brand-100">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
