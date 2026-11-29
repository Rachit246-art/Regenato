import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ABOUT_CONTENT } from '../../data/siteContent';
import eventsList from '../../data/events.json';
import { getAsset } from '../../utils/assets';
import './AboutPage.css';

export default function AboutPage() {
  const featuredEvents = eventsList.slice(0, 3);

  return (
    <div className="about-page">
      <div
        className="page-banner about-page__banner"
        style={{ backgroundImage: `url(${getAsset('images/banners/About.webp')})` }}
      >
        <div className="about-container">
          <h1 className="page-banner__title">About Us</h1>
        </div>
      </div>

      {/* 1. Company Overview */}
      <section className="about-section about-overview">
        <div className="about-container about-split">
          <div className="about-split__left">
            <span className="about-eyebrow">{ABOUT_CONTENT.eyebrow}</span>
          </div>
          <div className="about-split__right">
            <h2>{ABOUT_CONTENT.heading}</h2>
            <div className="about-overview__text">
              {ABOUT_CONTENT.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Company Projects / Milestones */}
      <section className="about-section about-milestones">
        <div className="about-container about-milestones__grid">
          <div className="about-milestones__intro">
            <span className="about-eyebrow">COMPANY PROJECTS</span>
            <h3 className="about-milestones__heading">
              Completed
              <br />
              Projects
              <br />
              Milestones
            </h3>
          </div>

          {ABOUT_CONTENT.milestones.map((m, idx) => (
            <motion.div
              key={m.year}
              className="milestone-item"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
            >
              <div className="milestone-item__year">{m.year}</div>
              <p>{m.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. Regenato Worldwide */}
      <section className="about-section about-worldwide">
        <div className="about-container about-worldwide__grid">
          <div>
            <h2>{ABOUT_CONTENT.worldwide.heading}</h2>
            <p>
              We are a Manufacturers of Crimping Tools, Applicators and Machineries of
              Premium quality. We have globally made our presence in countries like{' '}
              <strong>Germany, USA, Canada, Mexico, Czech Republic, UK etc.</strong>
            </p>
            <p>{ABOUT_CONTENT.worldwide.paragraphs[1]}</p>
          </div>
          <div className="about-worldwide__map">
            <img
              src={getAsset(ABOUT_CONTENT.worldwide.mapImage)}
              alt="Regenato Global Presence"
            />
          </div>
        </div>
      </section>

      {/* 4. Our Team */}
      <section className="about-section about-team">
        <div className="about-container">
          <span className="about-eyebrow">OUR TEAM</span>
          <div className="team-elevated-card">
            <div className="team-grid">
              {ABOUT_CONTENT.team.map((member) => (
                <article key={member.name} className="team-col">
                  <h3>{member.name}</h3>
                  <span className="team-col__role">{member.role}</span>
                  <div className="team-col__divider" />
                  <p>{member.bio}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Our Pressence / Events & Exhibits */}
      <section className="about-section about-events">
        <div className="about-container">
          <div className="about-events__header">
            <div>
              <span className="about-eyebrow">OUR PRESSENCE</span>
              <h2>Events &amp; Exhibits</h2>
            </div>
            <Link to="/media/" className="about-events__more">
              <span>MORE EVENTS</span>
              <span className="about-events__more-icon">
                <ArrowRight size={14} />
              </span>
            </Link>
          </div>

          <div className="about-events__grid">
            {featuredEvents.map((ev) => (
              <article key={ev.slug} className="about-event-card">
                <Link to={`/${ev.slug}/`} className="about-event-card__img">
                  <img src={getAsset(ev.cover)} alt={ev.title} />
                </Link>
                <h4>
                  <Link to={`/${ev.slug}/`}>{ev.title}</Link>
                </h4>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Bottom CTA */}
      <section className="about-section about-bottom-cta">
        <div className="about-container about-bottom-cta__grid">
          <h2>Find your purpose and build relationships with Regenato.</h2>
          <div className="about-bottom-cta__right">
            <h3>Would you like to discuss your requirement with us.</h3>
            <p>We have a complete range of products and accessories to fulfil your need.</p>
            <Link to="/contact/" className="btn-outline-red">
              Get Contacted
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
