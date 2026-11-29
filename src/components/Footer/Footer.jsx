import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, X } from 'lucide-react';
import { FOOTER_QUICK_LINKS, SOCIAL_LINKS, FACTORY_LOCATIONS } from '../../data/navigation';
import { getAsset } from '../../utils/assets';
import './Footer.css';

export default function Footer() {
  const [activeFactory, setActiveFactory] = useState(null);

  return (
    <>
      <footer className="site-footer">
        <div className="container site-footer__top">
          <div className="site-footer__col">
            <h3 className="site-footer__heading">Quick Links</h3>
            <ul className="site-footer__links">
              {FOOTER_QUICK_LINKS.map((item) => (
                <li key={item.label}>
                  <Link to={item.path}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer__col">
            <h3 className="site-footer__heading">Socials</h3>
            <ul className="site-footer__links">
              {SOCIAL_LINKS.map((item) => (
                <li key={item.label}>
                  <a href={item.url} target="_blank" rel="noopener noreferrer">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer__col site-footer__brand">
            <img
              src={getAsset('logos/footer-logo.webp')}
              alt="Regenato Logo"
              className="site-footer__logo"
            />
            {FACTORY_LOCATIONS.map((loc) => (
              <div key={loc.id} className="site-footer__location">
                <p>
                  <strong>{loc.city}:</strong> {loc.address}
                </p>
                <button
                  type="button"
                  className="site-footer__factory-btn"
                  onClick={() => setActiveFactory(loc)}
                >
                  View Factory
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="site-footer__bottom">
          <div className="container site-footer__bottom-inner">
            <p className="site-footer__copyright">
              Regenato &copy; 2022 / All Rights Reserved
            </p>
            <p className="site-footer__credit">
              Design and Developed by{' '}
              <a href="http://creativeacid.com/" target="_blank" rel="noopener noreferrer">
                creativeacid.com
              </a>
            </p>
          </div>
        </div>
      </footer>

      {activeFactory && (
        <div
          className="factory-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${activeFactory.city} Factory Location`}
          onClick={() => setActiveFactory(null)}
        >
          <div className="factory-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="factory-modal__close"
              aria-label="Close factory modal"
              onClick={() => setActiveFactory(null)}
            >
              <X size={20} />
            </button>
            <div className="factory-modal__header">
              <MapPin size={22} className="factory-modal__icon" />
              <h3>Regenato — {activeFactory.city} Manufacturing Unit</h3>
            </div>
            <p className="factory-modal__address">{activeFactory.address}</p>
            <div className="factory-modal__map">
              <iframe
                title={`${activeFactory.city} Factory Map`}
                src={`https://maps.google.com/maps?q=${encodeURIComponent(
                  activeFactory.mapQuery
                )}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

