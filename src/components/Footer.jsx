export default function Footer() {
  return (
    <footer className="border-t border-slate-100 py-8 text-center text-sm text-slate-500">
      <img src="./mw-logo.png" alt="Multiwork" className="mx-auto mb-3 h-10 w-auto" />
      © {new Date().getFullYear()} Multiwork · evcode.cloud
    </footer>
  );
}
