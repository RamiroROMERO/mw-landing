import { useState } from 'react';
import { phones, email, whatsapp } from '../contactInfo.js';

const initial = { name: '', company: '', email: '', phone: '', message: '', website: '' };

export default function Contact() {
  const [form, setForm] = useState(initial);
  const [state, setState] = useState({ status: 'idle', error: '' });

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  async function onSubmit(e) {
    e.preventDefault();
    setState({ status: 'sending', error: '' });
    try {
      const res = await fetch('./contact.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || 'No se pudo enviar el mensaje.');
      setForm(initial);
      setState({ status: 'sent', error: '' });
    } catch (err) {
      setState({ status: 'error', error: err.message });
    }
  }

  const input = 'mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-100';

  return (
    <section id="contacto" className="mx-auto max-w-3xl px-5 py-20">
      <h2 className="text-center text-3xl font-bold text-slate-900">Solicita una demostración</h2>
      <p className="mt-3 text-center text-slate-600">Cuéntanos de tu empresa y te contactamos para mostrarte el sistema.</p>

      <ul className="mt-8 flex flex-col items-center justify-center gap-3 text-sm text-slate-700 sm:flex-row sm:gap-8">
        {phones.map((p) => (
          <li key={p.href}>📞 <a href={p.href} className="font-medium hover:text-brand-700">{p.label}</a></li>
        ))}
        <li>💬 <a href={whatsapp.href} target="_blank" rel="noopener noreferrer" className="font-medium hover:text-brand-700">WhatsApp {whatsapp.label}</a></li>
        <li>✉️ <a href={`mailto:${email}`} className="font-medium hover:text-brand-700">{email}</a></li>
      </ul>

      {state.status === 'sent' ? (
        <div className="mt-10 rounded-xl bg-brand-50 p-8 text-center text-brand-900">
          <p className="text-xl font-semibold">¡Gracias! Recibimos tu mensaje.</p>
          <p className="mt-2 text-sm">Te contactaremos pronto.</p>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="mt-10 grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-medium text-slate-700">Nombre *
            <input required maxLength={80} value={form.name} onChange={set('name')} className={input} />
          </label>
          <label className="text-sm font-medium text-slate-700">Empresa
            <input maxLength={80} value={form.company} onChange={set('company')} className={input} />
          </label>
          <label className="text-sm font-medium text-slate-700">Correo *
            <input required type="email" maxLength={120} value={form.email} onChange={set('email')} className={input} />
          </label>
          <label className="text-sm font-medium text-slate-700">Teléfono
            <input maxLength={30} value={form.phone} onChange={set('phone')} className={input} />
          </label>
          <label className="text-sm font-medium text-slate-700 sm:col-span-2">Mensaje
            <textarea rows={4} maxLength={1500} value={form.message} onChange={set('message')} className={input} />
          </label>
          {/* Campo trampa anti-spam: las personas no lo ven. */}
          <input tabIndex={-1} autoComplete="off" value={form.website} onChange={set('website')} className="hidden" aria-hidden="true" />
          {state.status === 'error' && <p className="text-sm text-red-600 sm:col-span-2">{state.error}</p>}
          <button disabled={state.status === 'sending'} className="rounded-lg bg-brand-600 px-6 py-3 font-semibold text-white hover:bg-brand-700 disabled:opacity-60 sm:col-span-2">
            {state.status === 'sending' ? 'Enviando...' : 'Enviar'}
          </button>
        </form>
      )}
    </section>
  );
}
