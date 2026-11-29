import { useState, useEffect } from 'react';
import { ChevronUp } from 'lucide-react';
import { CONTACT_INFO } from '../../data/navigation';
import { getAsset } from '../../utils/assets';

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <a
        href={CONTACT_INFO.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-whatsapp"
        aria-label="Chat on WhatsApp"
      >
        <img src={getAsset('icons/whatsapp.webp')} alt="WhatsApp" />
      </a>

      {showTop && (
        <button
          type="button"
          className="scroll-to-top"
          aria-label="Scroll to top"
          onClick={scrollToTop}
        >
          <ChevronUp size={22} />
        </button>
      )}
    </>
  );
}

