import { solarPunkData } from '../data/solarPunkData';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>Solaris Nexus</h3>
          <p>Construyendo un futuro sostenible, juntos.</p>
        </div>
        
        <div className="footer-section">
          <h4>Enlaces</h4>
          <ul>
            {solarPunkData.footer.links.map((link) => (
              <li key={link.id}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>
        
        <div className="footer-section">
          <h4>Redes Sociales</h4>
          <div className="social-links">
            {solarPunkData.footer.social.map((social) => (
              <a key={social.id} href={social.href} title={social.platform} className="social-icon">
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>{solarPunkData.footer.copyright}</p>
      </div>
    </footer>
  );
}
