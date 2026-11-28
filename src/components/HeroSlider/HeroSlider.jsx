import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination, EffectFade } from 'swiper/modules';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES } from '../../data/siteContent';
import { getAsset } from '../../utils/assets';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import './HeroSlider.css';

export default function HeroSlider({ onEnquire }) {
  return (
    <section className="hero-slider" aria-label="Featured Machinery Slider">
      <Swiper
        modules={[Autoplay, Navigation, Pagination, EffectFade]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        speed={700}
        loop
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        navigation={{
          prevEl: '.hero-slider__prev',
          nextEl: '.hero-slider__next',
        }}
        pagination={{
          el: '.hero-slider__pagination',
          clickable: true,
        }}
        className="hero-slider__swiper"
      >
        {HERO_SLIDES.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="hero-slide">
              <img
                src={getAsset(slide.image)}
                alt={`${slide.category} — ${slide.headline}`}
                className="hero-slide__img"
              />
              <div className="hero-slide__cta-wrap">
                <button
                  type="button"
                  className="hero-slide__enquire-btn"
                  onClick={() => onEnquire(slide.category)}
                >
                  Enquire Now
                </button>
              </div>
            </div>
          </SwiperSlide>
        ))}

        <button
          type="button"
          className="hero-slider__arrow hero-slider__prev"
          aria-label="Previous slide"
        >
          <ChevronLeft size={28} />
        </button>
        <button
          type="button"
          className="hero-slider__arrow hero-slider__next"
          aria-label="Next slide"
        >
          <ChevronRight size={28} />
        </button>

        <div className="hero-slider__pagination" />
      </Swiper>
    </section>
  );
}

