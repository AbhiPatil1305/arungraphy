import { motion } from 'framer-motion';
import { ArrowUpRight, Calendar, Instagram, Mail, MessageCircle } from 'lucide-react';
import { AVAILABILITY_LIST, SITE_CONFIG } from '../data/gallery';
import { ViewfinderBrackets } from './ViewfinderBrackets';

interface ContactProps {
  onOpenBooking: () => void;
}

export function Contact({ onOpenBooking }: ContactProps) {
  const whatsappHref = `https://wa.me/${SITE_CONFIG.whatsappCountryCode}${
    SITE_CONFIG.whatsappNumber
  }?text=${encodeURIComponent(
    'Hi Arunadesh (ARUNGRAPHY), I would like to enquire about booking a photoshoot.'
  )}`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative border-t border-[#F4F0E8]/8 bg-[#101010] py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Professional Availability Banner */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 grid grid-cols-1 gap-8 border-b border-[#F4F0E8]/10 pb-14 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 text-[10px] tracking-[0.28em] uppercase text-[#B49A73]">
              <span>07</span>
              <span className="h-[1px] w-8 bg-[#B49A73]/60" />
              <span>Availability &amp; Assignments</span>
            </div>

            <h2
              id="contact-heading"
              className="mt-4 font-display text-4xl leading-[1.1] font-light text-[#F4F0E8] sm:text-5xl"
            >
              Available for Your Next{' '}
              <span className="font-editorial italic text-[#B49A73]">
                Creative Project.
              </span>
            </h2>

            <p className="mt-4 text-xs leading-relaxed text-[#A5A19A] sm:text-sm">
              Based in <span className="text-[#F4F0E8]">{SITE_CONFIG.locationPrimary}</span>,
              also associated with{' '}
              <span className="text-[#F4F0E8]">{SITE_CONFIG.locationSecondary}</span>.{' '}
              {SITE_CONFIG.travelNote}
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
              {AVAILABILITY_LIST.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 border-b border-[#F4F0E8]/8 pb-2.5 text-xs tracking-[0.1em] uppercase text-[#F4F0E8]/85"
                >
                  <span
                    aria-hidden="true"
                    className="h-1 w-1 shrink-0 rounded-full bg-[#B49A73]"
                  />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Booking Conversion Block */}
        <div className="relative border border-[#F4F0E8]/12 bg-[#191919] p-8 sm:p-14 lg:p-20">
          <ViewfinderBrackets size="lg" tone="accent" />

          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-center">
            {/* Left Statement & Single Prominent CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <span className="text-[10px] tracking-[0.28em] uppercase text-[#B49A73]">
                08 — Contact &amp; Booking
              </span>

              <h3 className="mt-5 font-display text-4xl leading-[1.08] font-light text-[#F4F0E8] sm:text-6xl lg:text-[4rem]">
                Let&rsquo;s create something{' '}
                <span className="font-editorial italic text-[#B49A73]">
                  worth remembering.
                </span>
              </h3>

              <p className="mt-6 max-w-xl text-sm leading-relaxed font-light text-[#A5A19A] sm:text-base">
                Share your shoot concept, event dates, or assignment brief to begin
                planning your session.
              </p>

              <div className="mt-10">
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="group inline-flex cursor-pointer items-center gap-3 border border-[#B49A73] bg-[#B49A73] px-7 py-4 text-[11px] font-medium tracking-[0.24em] uppercase text-[#101010] transition-colors duration-300 hover:bg-transparent hover:text-[#F4F0E8] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B49A73]"
                >
                  <Calendar className="h-4 w-4" strokeWidth={1.7} />
                  <span>BOOK A PHOTOSHOOT</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.7}
                  />
                </button>
              </div>
            </motion.div>

            {/* Right Direct Contact Details */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-6 border-t border-[#F4F0E8]/10 pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12"
            >
              <div>
                <p className="text-[10px] tracking-[0.26em] uppercase text-[#A5A19A]/75">
                  Email
                </p>
                <a
                  href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
                    'ARUNGRAPHY — Photography Inquiry'
                  )}`}
                  className="mt-2 inline-flex items-center gap-2.5 font-display text-xl sm:text-2xl text-[#F4F0E8] transition-colors hover:text-[#B49A73]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#B49A73]" strokeWidth={1.5} />
                  <span className="break-all">{SITE_CONFIG.email}</span>
                </a>
              </div>

              <div>
                <p className="text-[10px] tracking-[0.26em] uppercase text-[#A5A19A]/75">
                  WhatsApp
                </p>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-2.5 font-display text-2xl text-[#F4F0E8] transition-colors hover:text-[#B49A73]"
                >
                  <MessageCircle className="h-4 w-4 text-[#B49A73]" strokeWidth={1.5} />
                  <span>{SITE_CONFIG.phoneDisplay}</span>
                  <ArrowUpRight className="h-4 w-4 opacity-60" strokeWidth={1.5} />
                </a>
              </div>

              <div>
                <p className="text-[10px] tracking-[0.26em] uppercase text-[#A5A19A]/75">
                  Instagram
                </p>
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-2.5 font-display text-2xl text-[#F4F0E8] transition-colors hover:text-[#B49A73]"
                >
                  <Instagram className="h-4 w-4 text-[#B49A73]" strokeWidth={1.5} />
                  <span>{SITE_CONFIG.instagramHandle}</span>
                  <ArrowUpRight className="h-4 w-4 opacity-60" strokeWidth={1.5} />
                </a>
              </div>

              <div className="border-t border-[#F4F0E8]/10 pt-5">
                <p className="text-[10px] tracking-[0.26em] uppercase text-[#A5A19A]/75">
                  Location
                </p>
                <p className="mt-2 font-display text-xl text-[#F4F0E8]">
                  {SITE_CONFIG.locationPrimary}
                </p>
                <p className="mt-1 text-xs text-[#A5A19A]">
                  {SITE_CONFIG.locationSecondary} · {SITE_CONFIG.travelNote}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
