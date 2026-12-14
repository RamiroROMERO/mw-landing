const links = [
  ['Módulos', '#modulos'],
  ['Ventajas', '#ventajas'],
  ['Contacto', '#contacto'],
];

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <a href="#" className="flex items-center gap-2 text-lg font-bold text-brand-900">
          <img src="./favicon.svg" alt="" className="h-8 w-8" />
          Multiwork
        </a>
        <nav className="hidden gap-8 text-sm font-medium text-slate-600 md:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="hover:text-brand-700">{label}</a>
          ))}
        </nav>
        <a href="#contacto" className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700">
          Solicitar demo
        </a>
      </div>
    </header>
  );
}
