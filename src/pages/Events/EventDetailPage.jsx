import { useState } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import eventsList from '../../data/events.json';
import { getAsset } from '../../utils/assets';
import './Events.css';

export default function EventDetailPage({ slug }) {
  const event = eventsList.find((e) => e.slug === slug);
  const [previewImg, setPreviewImg] = useState(null);

  if (!event) {
    return (
      <div className="container" style={{ padding: '80px 20px', textAlign: 'center' }}>
        <h2>Event Not Found</h2>
        <Link to="/media/" className="btn-pill-red">
          Back to Events
        </Link>
      </div>
    );
  }

  return (
    <div className="event-detail-page">
      <div className="page-banner">
        <div className="container page-banner__inner">
          <h1 className="page-banner__title">{event.title}</h1>
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumbs__sep">/</span>
            <Link to="/media/">Events</Link>
            <span className="breadcrumbs__sep">/</span>
            <span>{event.title}</span>
          </nav>
        </div>
      </div>

      <section className="events-section">
        <div className="container">
          <div className="event-gallery-grid">
            {event.images.map((img, i) => (
              <button
                key={i}
                type="button"
                className="event-gallery-item"
                onClick={() => setPreviewImg(getAsset(img))}
              >
                <img src={getAsset(img)} alt={`${event.title} photo ${i + 1}`} />
              </button>
            ))}
          </div>
        </div>
      </section>

      {previewImg && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setPreviewImg(null)}
        >
          <button
            type="button"
            className="lightbox-close"
            aria-label="Close photo"
            onClick={() => setPreviewImg(null)}
          >
            <X size={24} />
          </button>
          <img
            src={previewImg}
            alt={event.title}
            className="lightbox-img"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}

