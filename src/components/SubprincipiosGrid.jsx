import { solarPunkData } from '../data/solarPunkData';

export default function SubprincipiosGrid() {
  return (
    <section className="subprincipios-section">
      <h2 className="section-title">GALERÍA SOLARPUNK</h2>
      <div className="subprincipios-grid">
        {solarPunkData.subprincipios.map((sub) => (
          <div key={sub.id} className="subprincipio-card" style={{ background: sub.gradient }}>
            <div className="subprincipio-icon">{sub.icon}</div>
            <h3>{sub.title}</h3>
            <p>{sub.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
