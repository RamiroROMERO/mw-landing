import { useEffect, useRef, useState } from 'react';
import { phones, email, whatsapp } from '../contactInfo.js';

const initial = { name: '', company: '', email: '', phone: '', message: '', website: '' };

const Icon = ({ children, className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    {children}
  </svg>
);
const IconUser = (p) => <Icon {...p}><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" /></Icon>;
const IconBuilding = (p) => <Icon {...p}><rect x="5" y="3" width="14" height="18" rx="1" /><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2" /></Icon>;
const IconMail = (p) => <Icon {...p}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></Icon>;
const IconPhone = (p) => <Icon {...p}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" /></Icon>;
const IconChart = (p) => <Icon {...p}><path d="M4 4v16h16" /><path d="m8 15 4-4 3 3 5-6" /></Icon>;
const IconBank = (p) => <Icon {...p}><path d="M3 10 12 4l9 6M5 10v8M9 10v8M15 10v8M19 10v8M3 20h18" /></Icon>;
const IconLayers = (p) => <Icon {...p}><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 13 9 5 9-5" /></Icon>;
const IconCalendar = (p) => <Icon {...p}><rect x="4" y="5" width="16" height="16" rx="2" /><path d="M4 10h16M9 3v4M15 3v4m-7 9 2.5 2.500L16 14" /></Icon>;
const IconShield = (p) => <Icon {...p}><path d="M12 3 5 6v5c0 5 3 8 7 10 4-2 7-5 7-10V6l-7-3Z" /></Icon>;
const IconCopy = (p) => <Icon {...p}><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V6a2 2 0 0 1 2-2h9" /></Icon>;
const IconExternal = (p) => <Icon {...p}><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></Icon>;
const IconWhatsApp = () => (
  <svg viewBox="0 0 32 32" className="h-5 w-5 fill-current" aria-hidden="true">
    <path d="M16 3C9.400 3 4 8.300 4 14.900c0 2.300.7 4.500 1.900 6.300L4 29l8-2.100c1.700.9 3.900 1.400 4 1.400 6.600 0 12-5.300 12-11.900S22.600 3 16 3zm5.900 17.300c-.3.700-1.500 1.300-2.200 1.500-.6.100-1.400.2-2-.1-.5-.2-1.200-.4-2.600-1-2.200-1-3.700-3.200-3.800-3.300-.1-.2-.9-1.200-.9-2.300s.6-1.600.8-1.900c.2-.2.500-.3.700-.3h.5c.2 0 .4 0 .6.500l.9 2.100c.1.200.1.400 0 .5l-.3.500-.4.400c-.1.200-.3.300-.1.600.2.300.7 1.100 1.500 1.800 1 .9 1.900 1.200 2.200 1.300.3.100.5.100.6-.1l.9-1c.2-.3.4-.2.700-.1l2 1c.3.100.5.200.5.300.1.200.1.700-.2 1.300z" />
  </svg>
);

const highlights = [
  [IconChart, 'Vende más rápido y controla tus cobros', 'Sabe exactamente quién te debe, cuánto y desde cuándo.'],
  [IconBank, 'Concilia tu dinero en minutos', 'Tu dinero ordenado sin pasar horas con el estado de cuenta.'],
  [IconLayers, 'Todo lo esencial de cada módulo', 'Gestión integral clara, rápida y diseñada para crecer.'],
];

function Field({ label, required, icon: IconCmp, error, children }) {
  return (
    <label className="block text-xs font-semibold text-slate-800">
      <span>{label}{required && <span className="text-pink-600"> *</span>}</span>
      <span className="relative mt-1.5 block">
        {IconCmp && <IconCmp className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />}
        {children}
      </span>
      {error && <span role="alert" className="mt-1 block text-[11px] font-medium text-red-600">{error}</span>}
    </label>
  );
}

export default function Contact() {
  const [form, setForm] = useState(initial);
  const [state, setState] = useState({ status: 'idle', error: '' });
  const [copied, setCopied] = useState(false);
  const [errors, setErrors] = useState({});
  const startedAt = useRef(Date.now());

  // Al pulsar "Ver en demo" en una tarjeta de modulo, el mensaje queda prellenado.
  useEffect(() => {
    const onDemo = (e) => setForm((f) => ({ ...f, message: `Hola, me gustaría ver una demostración del módulo ${e.detail}.` }));
    window.addEventListener('mw-demo', onDemo);
    return () => window.removeEventListener('mw-demo', onDemo);
  }, []);

  const set = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    if (errors[field]) {
      const { [field]: _omit, ...rest } = errors;
      setErrors(rest);
      // Si ya no queda ningun campo con error, se quita tambien el aviso general.
      if (Object.keys(rest).length === 0 && state.status === 'error') setState({ status: 'idle', error: '' });
    }
  };

  function validate(f) {
    const found = {};
    if (f.name.trim().length < 2) found.name = 'Escribe tu nombre.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) found.email = 'Escribe un correo válido.';
    if (f.phone.trim() && !/^[0-9+().\-\s]{6,30}$/.test(f.phone.trim())) found.phone = 'Escribe un teléfono válido.';
    return found;
  }

  async function onSubmit(e) {
    e.preventDefault();
    if (state.status === 'sending') return;
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) {
      setState({ status: 'error', error: 'Revisa los datos marcados.' });
      return;
    }
    setState({ status: 'sending', error: '' });
    try {
      const res = await fetch('./contact.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, elapsed: Date.now() - startedAt.current }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        if (data.fields) setErrors(data.fields);
        setState({ status: 'error', error: data.error || 'No se pudo enviar el mensaje. Inténtalo de nuevo.' });
        return;
      }
      setForm(initial);
      setErrors({});
      setState({ status: 'sent', error: '' });
    } catch {
      setState({ status: 'error', error: 'No pudimos conectar con el servidor. Revisa tu conexión o escríbenos por WhatsApp.' });
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  const inputBase = 'w-full rounded-xl border bg-slate-50 py-3 pl-10 pr-3 text-sm text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2';
  const inputCls = (f) => inputBase + (errors[f]
    ? ' border-red-300 bg-red-50/40 focus:border-red-400 focus:ring-red-100'
    : ' border-slate-200 focus:border-indigo-400 focus:ring-indigo-100');

  return (
    <section id="contacto" className="mx-auto max-w-6xl px-5 py-20">
      <div className="grid grid-cols-1 overflow-hidden rounded-3xl bg-white shadow-xl ring-1 ring-slate-100 lg:grid-cols-[1fr_1.05fr]">
        {/* Panel izquierdo */}
        <div className="min-w-0 bg-gradient-to-br from-[#0d1330] via-[#151b4d] to-[#1b2160] p-8 text-white sm:p-10">
          <span className="inline-block rounded-full border border-indigo-400/30 bg-indigo-400/10 px-4 py-1.5 text-xs font-semibold text-indigo-100">
            Demo personalizada • Multiwork
          </span>
          <h2 className="mt-6 text-3xl font-extrabold leading-tight sm:text-4xl">
            Descubre cuánto tiempo puede ahorrar tu empresa
          </h2>
          <p className="mt-4 text-base leading-relaxed text-indigo-100/80">
            Agenda una demostración sin compromiso y mira cómo se vería Multiwork en tu día a día.
          </p>

          <ul className="mt-8 space-y-5">
            {highlights.map(([IconCmp, title, text]) => (
              <li key={title} className="flex gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-400/15 text-indigo-200 ring-1 ring-indigo-300/20">
                  <IconCmp className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-sm font-bold">{title}</span>
                  <span className="mt-0.5 block text-xs leading-relaxed text-indigo-100/70">{text}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-8 border-t border-white/10 pt-6">
            <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-300">¿Prefieres contacto directo?</p>

            <a
              href={whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex items-center gap-3 rounded-2xl border border-emerald-400/25 bg-emerald-400/10 p-3.5 transition hover:bg-emerald-400/15"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-white"><IconWhatsApp /></span>
              <span className="flex-1">
                <span className="block text-[11px] font-semibold text-emerald-300">WhatsApp Directo</span>
                <span className="block whitespace-nowrap text-base font-bold">{whatsapp.label}</span>
              </span>
              <span className="flex items-center gap-1.5 rounded-lg bg-emerald-400/20 px-3 py-1.5 text-xs font-bold text-emerald-100">
                Chatear <IconExternal className="h-3.5 w-3.5" />
              </span>
            </a>

            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {phones.map((p, i) => (
                <a key={p.href} href={p.href} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3 transition hover:bg-white/10">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-400/20 text-indigo-200"><IconPhone className="h-4 w-4" /></span>
                  <span>
                    <span className="block text-[10px] text-indigo-200/70">Línea {i + 1}</span>
                    <span className="block text-sm font-bold">{p.label}</span>
                  </span>
                </a>
              ))}
            </div>

            <div className="mt-3 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-indigo-400/20 text-indigo-200"><IconMail className="h-4 w-4" /></span>
              <a href={`mailto:${email}`} className="min-w-0 flex-1">
                <span className="block text-[10px] text-indigo-200/70">Correo electrónico</span>
                <span className="block break-all text-sm font-bold">{email}</span>
              </a>
              <button type="button" onClick={copyEmail} className="flex shrink-0 items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-bold hover:bg-white/20">
                <IconCopy className="h-3.5 w-3.5" /> {copied ? 'Copiado' : 'Copiar'}
              </button>
            </div>
          </div>
        </div>

        {/* Panel derecho */}
        <div className="flex min-w-0 flex-col justify-center p-6 sm:p-12">
          {state.status === 'sent' ? (
            <div className="rounded-2xl bg-indigo-50 p-8 text-center text-indigo-950">
              <p className="text-xl font-bold">¡Gracias! Ya recibimos tu mensaje.</p>
              <p className="mt-2 text-sm text-indigo-900/80">Te contactaremos muy pronto para coordinar tu demostración.</p>
              <button
                type="button"
                onClick={() => { setState({ status: 'idle', error: '' }); startedAt.current = Date.now(); }}
                className="mt-5 text-sm font-bold text-indigo-700 underline hover:text-indigo-900"
              >
                Enviar otro mensaje
              </button>
            </div>
          ) : (
            <>
              <h3 className="text-2xl font-extrabold text-slate-900">Solicita tu sesión guiada</h3>
              <p className="mt-1.5 text-sm text-slate-500">Completa tus datos y un especialista te contactará a la brevedad.</p>

              <form onSubmit={onSubmit} noValidate className="mt-8 grid gap-4 sm:grid-cols-2">
                <Field label="Nombre" required icon={IconUser} error={errors.name}>
                  <input maxLength={80} value={form.name} onChange={set('name')} placeholder="Ej. Juan Perencejo" autoComplete="name" aria-invalid={!!errors.name} className={inputCls('name')} />
                </Field>
                <Field label="Empresa" icon={IconBuilding} error={errors.company}>
                  <input maxLength={80} value={form.company} onChange={set('company')} placeholder="Ej. Empresa de Juan" autoComplete="organization" className={inputCls('company')} />
                </Field>
                <Field label="Correo electrónico" required icon={IconMail} error={errors.email}>
                  <input type="email" maxLength={120} value={form.email} onChange={set('email')} placeholder="nombre@empresa.com" autoComplete="email" aria-invalid={!!errors.email} className={inputCls('email')} />
                </Field>
                <Field label="Teléfono" icon={IconPhone} error={errors.phone}>
                  <input type="tel" maxLength={30} value={form.phone} onChange={set('phone')} placeholder="Ej. 9933-2320" autoComplete="tel" aria-invalid={!!errors.phone} className={inputCls('phone')} />
                </Field>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-800">
                    Mensaje
                    <textarea
                      rows={5}
                      maxLength={1500}
                      value={form.message}
                      onChange={set('message')}
                      placeholder="Hola, me gustaría una demostración del uso del sistema, quedo atento."
                      className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-100"
                    />
                  </label>
                </div>
                {/* Campo trampa anti-spam: las personas no lo ven. */}
                <input tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} className="hidden" aria-hidden="true" />
                {state.status === 'error' && (
                  <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 sm:col-span-2">
                    {state.error}
                    {Object.keys(errors).length === 0 && (
                      <>
                        {' '}
                        <a href={whatsapp.href} target="_blank" rel="noopener noreferrer" className="font-bold underline">Escríbenos por WhatsApp</a>
                      </>
                    )}
                  </p>
                )}
                <button
                  disabled={state.status === 'sending'}
                  className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#1e4fd8] to-[#4338ca] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-500/30 transition hover:brightness-110 disabled:opacity-60 sm:col-span-2"
                >
                  <IconCalendar className="h-4 w-4" />
                  {state.status === 'sending' ? 'Enviando...' : 'Quiero mi demostración'}
                  <span aria-hidden="true">→</span>
                </button>
                <p className="flex items-center justify-center gap-1.5 text-xs text-slate-400 sm:col-span-2">
                  <IconShield className="h-3.5 w-3.5" /> Sin compromiso • Respuesta rápida el mismo día
                </p>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
