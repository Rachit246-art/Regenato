import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Minus } from 'lucide-react';
import { FAQS } from '../../data/faqs';
import { getAsset } from '../../utils/assets';
import './FaqsPage.css';

export default function FaqsPage() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="faqs-page">
      <div
        className="page-banner"
        style={{ backgroundImage: `url(${getAsset('images/banners/FAQ.webp')})` }}
      >
        <div className="container page-banner__inner">
          <h1 className="page-banner__title">FAQs</h1>
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span className="breadcrumbs__sep">/</span>
            <span>FAQs</span>
          </nav>
        </div>
      </div>

      <section className="faqs-section">
        <div className="container faqs-layout">
          <div className="faqs-intro">
            <span className="faqs-eyebrow">REGENATO FAQS</span>
            <h5>Frequently Asked Questions</h5>
            <h2>How we can help?</h2>
            <p>
              We work with our partners to streamline project plans that don’t just deliver
              on product perfection, but also delivers on time – crucial to success in a
              highly competitive market where every day counts.
            </p>
            <Link to="/contact/" className="btn-outline-red">
              Ask a Question
            </Link>
          </div>

          <div className="faqs-accordion">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.question}
                  className={`faq-item ${isOpen ? 'faq-item--open' : ''}`}
                >
                  <button
                    type="button"
                    className="faq-item__trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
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
      </section>
    </div>
  );
}

