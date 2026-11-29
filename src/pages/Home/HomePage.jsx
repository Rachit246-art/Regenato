import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import { ArrowRight, ChevronLeft, ChevronRight, Link2 } from 'lucide-react';
import HeroSlider from '../../components/HeroSlider/HeroSlider';
import ContactForm from '../../components/ContactForm/ContactForm';
import EnquiryModal from '../../components/EnquiryModal/EnquiryModal';
import { STATS, HOME_PRODUCTS, INDUSTRIES, PARTNER_LOGOS } from '../../data/siteContent';
import { getAsset } from '../../utils/assets';
import 'swiper/css';
import './HomePage.css';

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  const [enquiryProduct, setEnquiryProduct] = useState(null);
  const statsRef = useRef(null);
  const [counts, setCounts] = useState(STATS.map(() => 0));

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const obj = { progress: 0 };
      gsap.to(obj, {
        progress: 1,
        duration: 1.6,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 82%',
          once: true,
        },
        onUpdate: () => {
          setCounts(STATS.map((s) => Math.round(s.value * obj.progress)));
        },
      });
    }, statsRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="home-page">
      {/* 1. Hero Slider */}
      <HeroSlider onEnquire={(cat) => setEnquiryProduct(cat)} />

      {/* 2. Company Intro & 2x2 Statistics */}
      <section className="home-intro" ref={statsRef}>
        <div className="container home-intro__grid">
          <motion.div
            className="home-intro__text"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
          >
            <h2>Find your purpose and build relationships with Regenato.</h2>
            <p>
              We designed India’s first Bench Type
              <br />
              “Digital” Crimping Press in the year 1999.
            </p>
          </motion.div>

          <div className="home-stats__grid">
            {STATS.map((stat, idx) => (
              <div key={stat.label} className="home-stat-card">
                <div className="home-stat-card__number">
                  {counts[idx]}
                  {stat.suffix}
                </div>
                <div className="home-stat-card__label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Our Product Range (Dark Charcoal Section) */}
      <section className="home-products">
        <div className="container">
          <div className="home-products__header">
            <div>
              <h2>Our Product Range</h2>
              <p className="home-products__subtitle">
                A Portfolio of Applicators and Crimping related equipments
              </p>
            </div>
            <Link to="/products/" className="home-products__more">
              <span>MORE PRODUCTS</span>
              <span className="home-products__more-icon">
                <ArrowRight size={16} />
              </span>
            </Link>
          </div>

          <div className="home-products__grid">
            {HOME_PRODUCTS.map((item, idx) => (
              <motion.div
                key={item.title}
                className="home-product-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <Link to={item.path} className="home-product-card__media">
                  <img src={getAsset(item.image)} alt={item.title} />
                  <span className="home-product-card__corner" aria-hidden="true">
                    <Link2 size={16} />
                  </span>
                </Link>
                <h3 className="home-product-card__title">
                  <Link to={item.path}>{item.title}</Link>
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Industries Served */}
      <section className="home-industries">
        <div className="container">
          <div className="home-industries__header">
            <span className="home-industries__eyebrow">INDUSTRIES SERVERED</span>
            <h2>
              We work in partnership with all the major suppliers all around the world
            </h2>
          </div>

          <div className="home-industries__grid">
            {INDUSTRIES.map((ind, idx) => (
              <motion.div
                key={ind.title}
                className="industry-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
              >
                <div className="industry-card__icon">
                  <img src={getAsset(ind.icon)} alt="" />
                </div>
                <h4>{ind.title}</h4>
                <p>{ind.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Highlights & Enquiry CTA */}
      <section className="home-cta">
        <div className="container home-cta__grid">
          <motion.div
            className="home-cta__highlight"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
          >
            <h2>Find your purpose and build relationships with a Regenato.</h2>
            <div className="home-cta__image-wrap">
              <img
                src={getAsset('images/cutting.webp')}
                alt="Precision manufacturing at Regenato"
              />
            </div>
            <p>
              We work with our partners to streamline project plans that don’t just deliver
              on product perfection, but also delivers on time.
            </p>
          </motion.div>

          <motion.div
            className="home-cta__form-card"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
          >
            <h2>Would you like to discuss your requirement with us.</h2>
            <p>
              We have a complete range of products and accessories to fulfil your need.
            </p>
            <ContactForm />
          </motion.div>
        </div>
      </section>

      {/* 6. Product Catalogue Download & Partners Carousel */}
      <section className="home-partners" id="partners">
        <div className="container">
          <div className="home-catalogue">
            <a
              href="/catalogues/Catalogue_FINAL-2020-compressed.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="home-catalogue__link"
            >
              Download product catalog here
            </a>
            <div className="home-catalogue__triangle" aria-hidden="true" />
          </div>

          <div className="partners-carousel">
            <Swiper
              modules={[Navigation, Autoplay]}
              spaceBetween={24}
              slidesPerView={2}
              loop
              autoplay={{ delay: 2800, disableOnInteraction: false }}
              navigation={{
                prevEl: '.partners-carousel__prev',
                nextEl: '.partners-carousel__next',
              }}
              breakpoints={{
                540: { slidesPerView: 3 },
                768: { slidesPerView: 4 },
                1024: { slidesPerView: 5 },
              }}
            >
              {PARTNER_LOGOS.map((logo) => (
                <SwiperSlide key={logo.name}>
                  <div className="partner-logo-card">
                    <img src={getAsset(logo.image)} alt={logo.name} />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            <div className="partners-carousel__controls">
              <button
                type="button"
                className="partners-carousel__btn partners-carousel__prev"
                aria-label="Previous partner logos"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className="partners-carousel__btn partners-carousel__next"
                aria-label="Next partner logos"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>

      <EnquiryModal
        isOpen={Boolean(enquiryProduct)}
        onClose={() => setEnquiryProduct(null)}
        productName={enquiryProduct || ''}
      />
    </div>
  );
}

