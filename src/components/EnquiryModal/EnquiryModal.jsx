import { X } from 'lucide-react';
import ContactForm from '../ContactForm/ContactForm';
import './EnquiryModal.css';

export default function EnquiryModal({ isOpen, onClose, productName = '' }) {
  if (!isOpen) return null;

  return (
    <div
      className="enquiry-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Product Enquiry"
      onClick={onClose}
    >
      <div className="enquiry-modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="enquiry-modal__close"
          aria-label="Close enquiry popup"
          onClick={onClose}
        >
          <X size={20} />
        </button>

        <h3 className="enquiry-modal__title">
          Would you like to discuss your requirement with us.
        </h3>
        <p className="enquiry-modal__subtitle">
          We have a complete range of products and accessories to fulfil your need.
        </p>

        <ContactForm
          defaultQuery={productName ? `Enquiry regarding: ${productName}` : ''}
          onSuccess={onClose}
        />

        <button type="button" className="enquiry-modal__dismiss" onClick={onClose}>
          No, thank you. I do not want.
        </button>
      </div>
    </div>
  );
}

