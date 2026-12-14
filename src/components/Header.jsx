// Rutas absolutas (/#seccion) para que el menu funcione igual en el inicio y en las paginas internas.
const links = [
  ['Sistema', '/#sistema'],
  ['Módulos', '/#modulos'],
  ['Facturación electrónica', '/facturacion-electronica-honduras/'],
  ['Ventajas', '/#ventajas'],
];

export default function Header({ contactHref = '#contacto' }) {
  const items = [...links, ['Contacto', contactHref]];
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#141a30]/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <a href="/" aria-label="Multiwork, inicio" className="flex items-center gap-3">
          <img src="/mw-logo.png" alt="" width="40" height="40" className="h-10 w-auto" />
          <span className="leading-tight">
            <span className="block text-lg font-extrabold tracking-wide text-white">MULTI<span className="text-sky-400">WORK</span></span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">ERP empresarial</span>
          </span>
        </a>
        <nav aria-label="Principal" className="hidden gap-7 text-sm font-medium text-slate-200 md:flex">
          {items.map(([label, href]) => (
            <a key={label} href={href} className="transition hover:text-white">{label}</a>
          ))}
        </nav>
        <a
          href={contactHref}
          className="rounded-xl bg-gradient-to-r from-[#2563eb] to-[#4f46e5] px-4 py-2.5 text-sm font-bold text-white shadow-lg sm:px-5 shadow-blue-600/30 transition hover:brightness-110"
        >
          <span className="sm:hidden">Demo</span>
          <span className="hidden sm:inline">Solicitar demo →</span>
        </a>
      </div>
    </header>
  );
}
