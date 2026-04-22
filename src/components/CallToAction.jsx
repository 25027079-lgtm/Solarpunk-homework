import { solarPunkData } from '../data/solarPunkData';

export default function CallToAction() {
  return (
    <section className="cta-section">
      <div className="cta-content">
        <h2>{solarPunkData.callToAction.title}</h2>
        <p>{solarPunkData.callToAction.subtitle}</p>
        <form className="cta-form">
          <input type="email" placeholder="Ingresa tu correo electrónico" required />
          <button type="submit" className="btn-primary">Suscribirse</button>
        </form>
      </div>
    </section>
  );
}
