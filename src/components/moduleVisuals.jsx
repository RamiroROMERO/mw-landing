const I = ({ children }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden="true">
    {children}
  </svg>
);

export const icons = {
  invoice: <I><path d="M7 3h8l4 4v14H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" /><path d="M14 3v5h5M9 13h6M9 17h4" /></I>,
  box: <I><path d="m12 3 8 4.500v9L12 21l-8-4.500v-9L12 3Z" /><path d="m4 7.500 8 4.500 8-4.500M12 12v9" /></I>,
  book: <I><path d="M6 3h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" /><path d="M8 8h8M8 12h8M8 16h5" /></I>,
  bank: <I><path d="M3 10 12 4l9 6M5 10v8M9.500 10v8M14.500 10v8M19 10v8M3 20h18" /></I>,
  tax: <I><rect x="4" y="4" width="16" height="16" rx="2" /><path d="m8 16 8-8" /><circle cx="9" cy="9" r="1" /><circle cx="15" cy="15" r="1" /></I>,
  crane: <I><path d="M6 21V4h3l9 5M6 8h3M14 9v4m0 0a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3ZM4 21h10" /></I>,
  restaurant: <I><path d="M7 3v8a2 2 0 0 0 2 2v8M5 3v5M9 3v5M17 21V3c-2 1-3 4-3 8h3" /></I>,
  hospital: <I><rect x="4" y="5" width="16" height="16" rx="2" /><path d="M12 9v8M8 13h8M9 5V3h6v2" /></I>,
  people: <I><circle cx="9" cy="8" r="3.500" /><path d="M2.500 20c0-3.500 3-5.500 6.500-5.500S15.500 16.500 15.500 20M16 4.500a3.500 3.500 0 0 1 0 7M18 15c2 .7 3.500 2.300 3.500 5" /></I>,
  assets: <I><rect x="5" y="3" width="14" height="18" rx="1" /><path d="M9 7h2M13 7h2M9 11h2M13 11h2M10 21v-4h4v4" /></I>,
  crm: <I><circle cx="12" cy="8" r="3.500" /><path d="M5 21c0-4 3-6 7-6s7 2 7 6M18 4l1.500 1.500L22 3" /></I>,
  shield: <I><path d="M12 3 5 6v5c0 5 3 8 7 10 4-2 7-5 7-10V6l-7-3Z" /><path d="m9 12 2 2 4-4" /></I>,
};

export const CATS = {
  finance: { label: 'Finanzas y Cuentas', chip: 'bg-blue-50 text-blue-700 ring-blue-100', icon: 'bg-blue-50 text-blue-600' },
  operation: { label: 'Operación e Inventario', chip: 'bg-violet-50 text-violet-700 ring-violet-100', icon: 'bg-violet-50 text-violet-600' },
  industry: { label: 'Industria y Equipos', chip: 'bg-teal-50 text-teal-700 ring-teal-100', icon: 'bg-teal-50 text-teal-600' },
  control: { label: 'Control y Seguridad', chip: 'bg-slate-100 text-slate-700 ring-slate-200', icon: 'bg-slate-100 text-slate-600' },
};

