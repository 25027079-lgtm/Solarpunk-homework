import { solarPunkData } from '../data/solarPunkData';

export default function ArticulosSection() {
  return (
    <section className="articulos-section">
      <h2 className="section-title">ARTÍCULOS DESTACADOS</h2>
      <div className="articulos-grid">
        {solarPunkData.articulos.map((articulo) => (
          <article key={articulo.id} className="articulo-card">
            <div className="articulo-image" style={{ backgroundImage: articulo.image }}></div>
            <div className="articulo-content">
              <span className="articulo-category">{articulo.category}</span>
              <h3>{articulo.title}</h3>
              <p>{articulo.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
