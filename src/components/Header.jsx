const links = [
  ['Sistema', '#sistema'],
  ['Módulos', '#modulos'],
  ['Funciones', '#funciones'],
  ['Ventajas', '#ventajas'],
  ['Contacto', '#contacto'],
];

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-[#141a30]/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <a href="#" aria-label="Multiwork" className="flex items-center gap-3">
          <img src="./mw-logo.png" alt="" className="h-10 w-auto" />
          <span className="leading-tight">
            <span className="block text-lg font-extrabold tracking-wide text-white">MULTI<span className="text-sky-400">WORK</span></span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">ERP empresarial</span>
          </span>
        </a>
        <nav className="hidden gap-8 text-sm font-medium text-slate-200 md:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="transition hover:text-white">{label}</a>
          ))}
        </nav>
        <a
          href="#contacto"
          className="rounded-xl bg-gradient-to-r from-[#2563eb] to-[#4f46e5] px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-600/30 transition hover:brightness-110"
        >
          Solicitar demo →
        </a>
      </div>
    </header>
  );
}
