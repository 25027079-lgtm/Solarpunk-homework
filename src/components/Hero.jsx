import { solarPunkData } from '../data/solarPunkData';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h2 className="hero-title">{solarPunkData.hero.title}</h2>
        <p className="hero-subtitle">{solarPunkData.hero.subtitle}</p>
      </div>
      <div className="hero-background">
        <div className="hero-decoration"></div>
      </div>
    </section>
  );
}
