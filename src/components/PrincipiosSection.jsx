import { solarPunkData } from '../data/solarPunkData';

export default function PrincipiosSection() {
  return (
    <section className="principios-section">
      <h2 className="section-title">PRINCIPIOS CLAVE</h2>
      <div className="principios-grid">
        {solarPunkData.principios.map((principio) => (
          <div key={principio.id} className="principio-card" style={{ borderColor: principio.color }}>
            <div className="principio-icon">{principio.icon}</div>
            <h3>{principio.title}</h3>
            <p>{principio.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
