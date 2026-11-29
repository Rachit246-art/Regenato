import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import eventsList from '../../data/events.json';
import { getAsset } from '../../utils/assets';
import './Events.css';

export default function EventsPage() {
  return (
    <div className="events-page">
      <div
        className="page-banner"
        style={{ backgroundImage: `url(${getAsset('images/banners/Events.webp')})` }}
      >
        <div className="container page-banner__inner">
          <h1 className="page-banner__title">Events</h1>
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumbs__sep">/</span>
            <span>Events</span>
          </nav>
        </div>
      </div>

      <section className="events-section">
        <div className="container">
          <div className="events-grid">
            {eventsList.map((ev, idx) => (
              <motion.article
                key={ev.slug}
                className="event-card"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
              >
                <Link to={`/${ev.slug}/`} className="event-card__img-wrap">
                  <img src={getAsset(ev.cover)} alt={ev.title} />
                </Link>
                <div className="event-card__body">
                  <h4>
                    <Link to={`/${ev.slug}/`}>{ev.title}</Link>
                  </h4>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

