import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Logo } from './Logo';
import { SITE_CONFIG } from '../data/gallery';

const NAV_LINKS = [
  { label: 'Collection', href: '#collection' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Journey', href: '#journey' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  onOpenBooking: () => void;
}

export function Navbar({ onOpenBooking }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#101010]/88 backdrop-blur-md border-b border-[#F4F0E8]/8 py-4'
            : 'bg-gradient-to-b from-[#101010]/85 via-[#101010]/30 to-transparent py-6'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-14">
          <a
            href="#top"
            aria-label="ARUNGRAPHY Home"
            className="focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B49A73]"
          >
            <Logo size="sm" />
          </a>

          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative text-[11px] font-medium uppercase tracking-[0.2em] text-[#A5A19A] transition-colors duration-300 hover:text-[#F4F0E8] focus:outline-none focus-visible:text-[#B49A73]"
              >
                {link.label}
                <span className="absolute -bottom-1.5 left-0 h-[1px] w-0 bg-[#B49A73] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onOpenBooking}
              className="hidden sm:inline-flex cursor-pointer items-center border border-[#B49A73]/60 px-4 py-2 text-[10px] font-medium tracking-[0.22em] uppercase text-[#F4F0E8] transition-colors duration-300 hover:bg-[#B49A73] hover:text-[#101010] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B49A73]"
            >
              Book a Shoot
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex items-center justify-center p-1.5 text-[#F4F0E8] lg:hidden focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B49A73]"
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[70] flex flex-col justify-between bg-[#101010] px-6 py-7 lg:hidden"
          >
            <div className="flex items-center justify-between">
              <Logo size="sm" />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 text-[#F4F0E8]"
              >
                <X className="h-6 w-6" strokeWidth={1.5} />
              </button>
            </div>

            <nav aria-label="Mobile Navigation" className="flex flex-col gap-5">
              {NAV_LINKS.map((link, i) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-display text-3xl sm:text-4xl font-light tracking-wide text-[#F4F0E8] transition-colors hover:text-[#B49A73]"
                >
                  <span className="mr-4 text-xs font-sans tracking-[0.25em] text-[#B49A73]">
                    0{i + 1}
                  </span>
                  {link.label}
                </a>
              ))}

              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenBooking();
                }}
                className="mt-4 self-start border border-[#B49A73] bg-[#B49A73] px-6 py-3 text-[11px] font-medium tracking-[0.22em] uppercase text-[#101010]"
              >
                Book a Photoshoot
              </button>
            </nav>

            <div className="border-t border-[#F4F0E8]/10 pt-5 text-[11px] tracking-[0.2em] uppercase text-[#A5A19A]">
              <p>{SITE_CONFIG.instagramHandle}</p>
              <p className="mt-1 text-[#A5A19A]/70">{SITE_CONFIG.locationBadge}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
