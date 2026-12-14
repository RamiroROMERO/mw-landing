import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Screens from './components/Screens.jsx';
import Modules from './components/Modules.jsx';
import Integration from './components/Integration.jsx';
import ModuleDetails from './components/ModuleDetails.jsx';
import Benefits from './components/Benefits.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import WhatsAppButton from './components/WhatsAppButton.jsx';
import ContentPage from './components/ContentPage.jsx';
import NotFoundPage from './components/NotFoundPage.jsx';
import { getPage } from './seo/pages.js';

export default function App({ page = 'home' }) {
  const current = getPage(page);

  let body;
  if (current.key === 'home') {
    body = (
      <>
        <Hero />
        <Screens />
        <Modules />
        <Integration />
        <ModuleDetails />
        <Benefits />
        <Contact />
      </>
    );
  } else if (current.key === 'notfound') {
    body = <NotFoundPage />;
  } else {
    body = (
      <>
        <ContentPage page={current} />
        <Contact />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-white text-slate-800 antialiased">
      {/* En la 404 no hay formulario: el contacto lleva al inicio */}
      <Header contactHref={current.key === 'notfound' ? '/#contacto' : '#contacto'} />
      <main>{body}</main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
