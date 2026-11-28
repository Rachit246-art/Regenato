import { useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import './ContactForm.css';

/**
 * Reusable enquiry/contact form matching the original Contact Form 7 fields:
 * Your Name, Your Email (required), Your Mobile (required), Your Query.
 *
 * Backend Integration Note:
 * Replace the simulated submission in `handleSubmit` with a POST request
 * to your backend API / CRM webhook / EmailJS / Formspree endpoint.
 */
export default function ContactForm({ defaultQuery = '', onSuccess }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    mobile: '',
    query: defaultQuery,
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.mobile.trim()) {
      next.mobile = 'Please enter your mobile number.';
    } else if (!/^[+\d\s()-]{7,20}$/.test(form.mobile.trim())) {
      next.mobile = 'Please enter a valid phone/mobile number.';
    }
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitted(true);
    setForm({ name: '', email: '', mobile: '', query: '' });
    if (onSuccess) {
      setTimeout(onSuccess, 1800);
    }
  };

  return (
    <form className="regenato-form" onSubmit={handleSubmit} noValidate>
      <div className="regenato-form__field">
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
      </div>

      <div className="regenato-form__field">
        <input
          type="email"
          name="email"
          placeholder="Your Email *"
          required
          aria-invalid={Boolean(errors.email)}
          value={form.email}
          onChange={(e) => {
            setForm({ ...form, email: e.target.value });
            if (errors.email) setErrors({ ...errors, email: '' });
          }}
        />
        {errors.email && (
          <span className="regenato-form__error">
            <AlertCircle size={14} /> {errors.email}
          </span>
        )}
      </div>

      <div className="regenato-form__field">
        <input
          type="tel"
          name="mobile"
          placeholder="Your Mobile *"
          required
          aria-invalid={Boolean(errors.mobile)}
          value={form.mobile}
          onChange={(e) => {
            setForm({ ...form, mobile: e.target.value });
            if (errors.mobile) setErrors({ ...errors, mobile: '' });
          }}
        />
        {errors.mobile && (
          <span className="regenato-form__error">
            <AlertCircle size={14} /> {errors.mobile}
          </span>
        )}
      </div>

      <div className="regenato-form__field">
        <input
          type="text"
          name="query"
          placeholder="Your Query"
          value={form.query}
          onChange={(e) => setForm({ ...form, query: e.target.value })}
        />
      </div>

      <button type="submit" className="btn-outline-red regenato-form__submit">
        Get Contacted
      </button>

      {submitted && (
        <div className="regenato-form__success" role="status">
          <CheckCircle2 size={18} />
          <span>
            Thank you! Your enquiry has been recorded. Our team will contact you shortly.
          </span>
        </div>
      )}
    </form>
  );
}

