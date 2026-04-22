import { solarPunkData } from '../data/solarPunkData';

export default function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <span className="logo-icon">🌱</span>
          <h1>Solaris Nexus</h1>
        </div>
        <nav className="nav">
          {solarPunkData.navigation.map((item) => (
            <a key={item.id} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
          <button className="btn-unite">ÚNETE</button>
        </nav>
      </div>
    </header>
  );
}
