import Header from './components/Header';
import Hero from './components/Hero';
import PrincipiosSection from './components/PrincipiosSection';
import SubprincipiosGrid from './components/SubprincipiosGrid';
import ArticulosSection from './components/ArticulosSection';
import GaleriaSection from './components/GaleriaSection';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';
import './styles/main.css';

export default function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <PrincipiosSection />
        <SubprincipiosGrid />
        <ArticulosSection />
        <GaleriaSection />
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
}
