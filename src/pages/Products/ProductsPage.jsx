import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Plus, Minus } from 'lucide-react';
import { MAIN_CATEGORIES } from '../../data/products';
import { STATS } from '../../data/siteContent';
import { FAQS } from '../../data/faqs';
import { getAsset } from '../../utils/assets';
import './Products.css';

export default function ProductsPage() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="products-page">
      <div className="page-banner">
        <div className="container page-banner__inner">
          <h1 className="page-banner__title">Products</h1>
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumbs__sep">/</span>
            <span>Products</span>
          </nav>
        </div>
      </div>

      <section className="products-overview">
        <div className="container">
          <div className="products-overview__grid">
            {MAIN_CATEGORIES.map((cat, idx) => (
              <motion.article
                key={cat.slug}
                className="main-cat-card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
              >
                <Link to={cat.path} className="main-cat-card__img-wrap">
                  <img src={getAsset(cat.image)} alt={cat.title} />
                </Link>
                <div className="main-cat-card__body">
                  <h2>
                    <Link to={cat.path}>{cat.title}</Link>
                  </h2>
                  <Link to={cat.path} className="main-cat-card__link">
                    VIEW MORE <ArrowRight size={15} />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="products-help-band">
        <div className="container">
          <div className="products-stats-intro">
            <div>
              <h2>Find your purpose and build relationships with Regenato.</h2>
              <p>
                We designed India&apos;s first Bench Type
                <br />
                “Digital” Crimping Press in the year 1999.
              </p>
            </div>
            <div className="products-stats-grid">
              {STATS.map((s) => (
                <div key={s.label} className="home-stat-card">
                  <div className="home-stat-card__number">
                    {s.value}
                    {s.suffix}
                  </div>
                  <div className="home-stat-card__label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="products-faqs-block">
            <span className="products-help-band__eyebrow">GENERAL FAQS</span>
            <h5>How Can We Help?</h5>
            <div className="faqs-accordion">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.question}
                    className={`faq-item ${isOpen ? 'faq-item--open' : ''}`}
                  >
                    <button
                      type="button"
                      className="faq-item__trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    >
                      <span>{item.question}</span>
                      {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                    </button>
                    {isOpen && (
                      <div className="faq-item__panel">
                        <p style={{ whiteSpace: 'pre-line' }}>{item.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
