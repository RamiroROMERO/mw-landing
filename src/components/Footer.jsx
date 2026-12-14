import { phones, email } from '../contactInfo.js';

export default function Footer() {
  return (
    <footer className="border-t border-slate-100 py-8 text-center text-sm text-slate-500">
      <img src="./mw-logo.png" alt="Multiwork" className="mx-auto mb-3 h-10 w-auto" />
      <p className="mb-2">
        {phones.map((p, i) => (
          <span key={p.href}>{i > 0 && ' · '}<a href={p.href} className="hover:text-brand-700">{p.label}</a></span>
        ))}
        {' · '}
        <a href={`mailto:${email}`} className="hover:text-brand-700">{email}</a>
      </p>
      © {new Date().getFullYear()} Multiwork · evcode.cloud
    </footer>
  );
}
