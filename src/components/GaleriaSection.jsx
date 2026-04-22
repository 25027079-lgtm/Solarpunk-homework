import { solarPunkData } from '../data/solarPunkData';

export default function GaleriaSection() {
  return (
    <section className="galeria-section">
      <h2 className="section-title">GALERÍA SOLARPUNK</h2>
      <div className="galeria-grid">
        {solarPunkData.galeria.map((item) => (
          <div key={item.id} className="galeria-item hexagon" style={{ backgroundColor: item.color }}>
            <div className="galeria-content">
              <p>{item.title}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
