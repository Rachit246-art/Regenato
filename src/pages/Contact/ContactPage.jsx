import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ExternalLink } from 'lucide-react';
import ContactForm from '../../components/ContactForm/ContactForm';
import { CONTACT_INFO, FACTORY_LOCATIONS } from '../../data/navigation';
import { getAsset } from '../../utils/assets';
import './ContactPage.css';

export default function ContactPage() {
  return (
    <div className="contact-page">
      <div
        className="page-banner"
        style={{ backgroundImage: `url(${getAsset('images/banners/Contact.webp')})` }}
      >
        <div className="container page-banner__inner">
          <h1 className="page-banner__title">Contact</h1>
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumbs__sep">/</span>
            <span>Contact</span>
          </nav>
        </div>
      </div>

      <section className="contact-main">
        <div className="container contact-main__grid">
          <div className="contact-info">
            <span className="contact-eyebrow">OUR SERVICES</span>
            <h2>Would you like to discuss a project?</h2>

            <div className="contact-block">
              <div className="contact-block__icon">
                <Phone size={22} />
              </div>
              <div>
                <h5>Call Us</h5>
                <p>
                  Direct:{' '}
                  <a href={`tel:${CONTACT_INFO.direct.replace(/\s+/g, '')}`}>
                    {CONTACT_INFO.direct}
                  </a>
                </p>
                <p>
                  Phone:{' '}
                  <a href={`tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`}>
                    {CONTACT_INFO.phone}
                  </a>
                </p>
              </div>
            </div>

            <div className="contact-block">
              <div className="contact-block__icon">
                <Mail size={22} />
              </div>
              <div>
                <h5>Email Us</h5>
                {CONTACT_INFO.emails.map((email) => (
                  <p key={email}>
                    <a href={`mailto:${email}`}>{email}</a>
                  </p>
                ))}
              </div>
            </div>

            <div className="contact-block">
              <div className="contact-block__icon">
                <MapPin size={22} />
              </div>
              <div>
                <h5>Our Address</h5>
                {FACTORY_LOCATIONS.map((loc) => (
                  <p key={loc.id}>
                    <strong>{loc.city}:</strong> {loc.address}
                  </p>
                ))}
              </div>
            </div>
          </div>

          <div className="contact-form-panel">
            <h3>Send Us an Enquiry</h3>
            <p>
              We have a complete range of products and accessories to fulfil your need.
            </p>
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="contact-maps-section" aria-label="Factory Locations">
        <div className="container">
          <div className="contact-maps__header">
            <span className="contact-eyebrow">OUR LOCATIONS</span>
            <h2>Visit Our Manufacturing Units</h2>
          </div>

          <div className="contact-maps__grid">
            {FACTORY_LOCATIONS.map((loc) => (
              <div key={loc.id} className="contact-map-card">
                <div className="contact-map-card__top">
                  <div className="contact-map-card__meta">
                    <span className="contact-map-card__pin">
                      <MapPin size={18} />
                    </span>
                    <div>
                      <h4>{loc.city}</h4>
                      <p>{loc.address}</p>
                    </div>
                  </div>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      loc.mapQuery
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-map-card__dir"
                  >
                    Directions <ExternalLink size={14} />
                  </a>
                </div>

                <div className="contact-map-card__frame">
                  <iframe
                    title={`${loc.city} Factory Location Map`}
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(
                      loc.mapQuery
                    )}&output=embed`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
