import { useEffect, useRef, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';

const EMPTY_FORM = { name: '', email: '', phone: '', message: '' };
const inputClass =
  'min-h-[52px] w-full rounded-xl border border-line bg-white px-3.5 py-2 text-ink outline-none transition focus:border-violet focus:ring-2 focus:ring-violet/20';
const labelClass = 'mb-3 block text-sm font-bold text-ink';

export default function ContactModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [submitted, setSubmitted] = useState(false);
  const firstFieldRef = useRef(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll(
        'button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [href]',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    firstFieldRef.current?.focus();
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleChange = (event) => {
    setFormData((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  // Static site: no backend delivery exists yet. Be honest about that instead
  // of pretending the inquiry was sent.
  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-deep/70 p-3 backdrop-blur-md sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-modal-title"
        aria-describedby="contact-modal-description"
        className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-line bg-white shadow-card"
      >
        <div className="max-h-[95vh] overflow-y-auto">
          <div className="border-b border-line px-8 py-6 sm:px-10">
            <div className="flex items-start justify-between">
              <div>
                <h2
                  id="contact-modal-title"
                  className="text-base font-bold tracking-tight text-ink sm:text-2xl"
                >
                  Contact Us
                </h2>
                <p id="contact-modal-description" className="mt-3 text-base text-muted">
                  Tell us what you need help with and I&apos;ll get back to you as soon as
                  possible.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="ml-4 inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-xl p-2 text-muted transition hover:bg-lilac hover:text-ink focus-visible:outline-2 focus-visible:outline-violet"
              >
                <X aria-hidden="true" size={20} />
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 px-6 py-7 sm:px-10">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className={labelClass}>
                  Name
                </label>
                <input
                  ref={firstFieldRef}
                  id="contact-name"
                  type="text"
                  name="name"
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="contact-email" className={labelClass}>
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-phone" className={labelClass}>
                Phone <span className="font-normal text-muted">(optional)</span>
              </label>
              <input
                id="contact-phone"
                type="tel"
                name="phone"
                autoComplete="tel"
                value={formData.phone}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="contact-message" className={labelClass}>
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={4}
                placeholder="Write your message here..."
                className={`${inputClass} resize-y placeholder:text-muted`}
              />
            </div>

            <p className="rounded-2xl border border-violet/30 bg-lilac px-4 py-3 text-sm font-medium text-ink">
              Heads up: this form isn&apos;t connected yet, so submitting won&apos;t send your
              message. We&apos;re connecting it soon.
            </p>

            {submitted && (
              <p
                role="status"
                className="rounded-2xl border border-violet/30 bg-lilac px-4 py-3 text-sm font-medium text-ink"
              >
                Nothing was sent — this form isn&apos;t connected yet. Your details are still
                shown above; please check back once it&apos;s connected.
              </p>
            )}

            <button
              type="submit"
              className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-violet px-5 py-3 font-bold text-white transition hover:bg-violetdark focus-visible:outline-2 focus-visible:outline-violet active:scale-[0.99]"
            >
              Submit
              <ArrowRight aria-hidden="true" size={18} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
