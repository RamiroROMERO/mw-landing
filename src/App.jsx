import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Screens from './components/Screens.jsx';
import Modules from './components/Modules.jsx';
import ModuleDetails from './components/ModuleDetails.jsx';
import Benefits from './components/Benefits.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import WhatsAppButton from './components/WhatsAppButton.jsx';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-800 antialiased">
      <Header />
      <main>
        <Hero />
        <Screens />
        <Modules />
        <ModuleDetails />
        <Benefits />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
