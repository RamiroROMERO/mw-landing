const benefits = [
  ['Cero doble digitación', 'Una factura descuenta el inventario, registra lo que te deben y genera la contabilidad. Ahorras tiempo y evitas errores.'],
  ['Cumple con Honduras sin esfuerzo', 'Facturas con CAI, ISV, retenciones, libros para tu declaración y planillas con RAP, IHSS y décimo tercer y cuarto mes.'],
  ['Decide con control total', 'Cada persona ve solo lo que le corresponde, los períodos cerrados quedan protegidos y sabes quién cambió qué y cuándo.'],
  ['Tu negocio, donde estés', 'Atiende tu empresa desde la oficina, la sucursal o tu casa, con cualquier navegador y sin instalar nada.'],
];

export default function Benefits() {
  return (
    <section id="ventajas" className="bg-brand-900 py-20 text-white">
      <div className="mx-auto max-w-6xl px-5">
        <h2 className="text-center text-3xl font-bold">Lo que ganas con Multiwork</h2>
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
