import { useEffect, useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, MapPin, MessageCircle, Send, X } from 'lucide-react';
import { SERVICE_OPTIONS, SITE_CONFIG } from '../data/gallery';
import { ViewfinderBrackets } from './ViewfinderBrackets';

interface BookingModalProps {
  isOpen: boolean;
  initialService?: string;
  onClose: () => void;
}

export function BookingModal({
  isOpen,
  initialService = 'Portrait Photography',
  onClose,
}: BookingModalProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [service, setService] = useState(initialService);
  const [preferredDate, setPreferredDate] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    setService(initialService);
  }, [initialService]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const lines = [
      'Hello Arunadesh (ARUNGRAPHY),',
      '',
      'I would like to enquire about a photography assignment:',
      `• Name: ${name.trim() || 'Not specified'}`,
      `• Contact: ${contact.trim() || 'Not specified'}`,
      `• Service: ${service}`,
      `• Preferred Date: ${preferredDate || 'Flexible'}`,
      `• Location: ${location.trim() || 'Bangalore / To be discussed'}`,
      '',
      'Project Vision:',
      description.trim() || 'Looking forward to discussing the shoot details.',
    ];

    const url = `https://wa.me/${SITE_CONFIG.whatsappCountryCode}${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          onClick={onClose}
          className="fixed inset-0 z-[85] flex items-center justify-center overflow-y-auto bg-[#0a0a0a]/92 backdrop-blur-md p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.985 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative my-auto w-full max-w-2xl border border-[#F4F0E8]/15 bg-[#141414] p-6 sm:p-10"
          >
            <ViewfinderBrackets size="md" tone="accent" />

            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#F4F0E8]/10 pb-6">
              <div>
                <p className="text-[10px] tracking-[0.28em] uppercase text-[#B49A73]">
                  Assignment Inquiry · {SITE_CONFIG.brand}
                </p>
                <h2
                  id="booking-modal-title"
                  className="mt-2 font-display text-3xl font-light text-[#F4F0E8] sm:text-4xl"
                >
                  Book a{' '}
                  <span className="font-editorial italic text-[#B49A73]">
                    Photoshoot
                  </span>
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close booking form"
                className="cursor-pointer border border-[#F4F0E8]/15 p-2 text-[#A5A19A] transition-colors hover:border-[#B49A73] hover:text-[#F4F0E8] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B49A73]"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-[10px] tracking-[0.22em] uppercase text-[#A5A19A]"
                  >
                    Your Name *
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Ananya Rao"
                    className="mt-2 w-full border border-[#F4F0E8]/15 bg-[#101010] px-3.5 py-2.5 text-sm text-[#F4F0E8] placeholder-[#A5A19A]/45 transition-colors focus:border-[#B49A73] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-contact"
                    className="block text-[10px] tracking-[0.22em] uppercase text-[#A5A19A]"
                  >
                    Email or Phone *
                  </label>
                  <input
                    id="booking-contact"
                    type="text"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="Phone number or email"
                    className="mt-2 w-full border border-[#F4F0E8]/15 bg-[#101010] px-3.5 py-2.5 text-sm text-[#F4F0E8] placeholder-[#A5A19A]/45 transition-colors focus:border-[#B49A73] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-service"
                    className="block text-[10px] tracking-[0.22em] uppercase text-[#A5A19A]"
                  >
                    Photography Service
                  </label>
                  <select
                    id="booking-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="mt-2 w-full border border-[#F4F0E8]/15 bg-[#101010] px-3.5 py-2.5 text-sm text-[#F4F0E8] transition-colors focus:border-[#B49A73] focus:outline-none"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#141414]">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-[10px] tracking-[0.22em] uppercase text-[#A5A19A]"
                  >
                    Preferred Date
                  </label>
                  <div className="relative mt-2">
                    <input
                      id="booking-date"
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full border border-[#F4F0E8]/15 bg-[#101010] px-3.5 py-2.5 text-sm text-[#F4F0E8] transition-colors focus:border-[#B49A73] focus:outline-none [color-scheme:dark]"
                    />
                    <Calendar className="pointer-events-none absolute top-1/2 right-3 h-3.5 w-3.5 -translate-y-1/2 text-[#A5A19A]/60 sm:hidden" />
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-location"
                  className="block text-[10px] tracking-[0.22em] uppercase text-[#A5A19A]"
                >
                  Shoot Location
                </label>
                <div className="relative mt-2">
                  <MapPin
                    className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-[#B49A73]/80"
                    strokeWidth={1.5}
                  />
                  <input
                    id="booking-location"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Bangalore, Bidar, or Travel Destination"
                    className="w-full border border-[#F4F0E8]/15 bg-[#101010] py-2.5 pr-3.5 pl-9 text-sm text-[#F4F0E8] placeholder-[#A5A19A]/45 transition-colors focus:border-[#B49A73] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-description"
                  className="block text-[10px] tracking-[0.22em] uppercase text-[#A5A19A]"
                >
                  Project Description
                </label>
                <textarea
                  id="booking-description"
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Share your vision, mood, event timings, or references..."
                  className="mt-2 w-full resize-none border border-[#F4F0E8]/15 bg-[#101010] px-3.5 py-2.5 text-sm text-[#F4F0E8] placeholder-[#A5A19A]/45 transition-colors focus:border-[#B49A73] focus:outline-none"
                />
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-[#F4F0E8]/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <a
                  href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
                    `ARUNGRAPHY — ${service} Inquiry`
                  )}`}
                  className="inline-flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-[#A5A19A] transition-colors hover:text-[#B49A73]"
                >
                  <Send className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>Prefer Email ({SITE_CONFIG.email})</span>
                </a>

                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center justify-center gap-2.5 border border-[#B49A73] bg-[#B49A73] px-6 py-3 text-[11px] font-medium tracking-[0.22em] uppercase text-[#101010] transition-all duration-300 hover:bg-transparent hover:text-[#F4F0E8] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B49A73]"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.7} />
                  <span>Send Inquiry via WhatsApp</span>
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
