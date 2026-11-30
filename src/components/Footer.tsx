import { ArrowUp } from 'lucide-react';
import { SITE_CONFIG } from '../data/gallery';
import { Logo } from './Logo';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#F4F0E8]/8 bg-[#101010] py-16 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <div className="max-w-lg">
            <Logo size="md" />
            <p className="mt-3 font-editorial italic text-lg text-[#B49A73]">
              &ldquo;{SITE_CONFIG.tagline}&rdquo;
            </p>
            <p className="mt-3 text-xs leading-relaxed text-[#A5A19A] sm:text-sm">
              Photography is not simply about capturing an image. It is about
              creating something worth remembering.
            </p>
          </div>

          <div className="flex flex-col gap-3 text-[11px] tracking-[0.2em] uppercase text-[#A5A19A] sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#B49A73]"
            >
              {SITE_CONFIG.instagramHandle}
            </a>
            <span className="hidden sm:inline text-[#F4F0E8]/20">·</span>
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="transition-colors hover:text-[#B49A73]"
            >
              {SITE_CONFIG.email}
            </a>
            <span className="hidden sm:inline text-[#F4F0E8]/20">·</span>
            <a
              href={`tel:+${SITE_CONFIG.whatsappCountryCode}${SITE_CONFIG.whatsappNumber}`}
              className="transition-colors hover:text-[#B49A73]"
            >
              {SITE_CONFIG.phoneDisplay}
            </a>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group inline-flex cursor-pointer items-center gap-2.5 self-start border border-[#F4F0E8]/15 px-4 py-2.5 text-[10px] tracking-[0.24em] uppercase text-[#F4F0E8]/85 transition-colors hover:border-[#B49A73] hover:text-[#B49A73] lg:self-auto focus:outline-none focus-visible:ring-1 focus-visible:ring-[#B49A73]"
          >
            <span>Back to top</span>
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
              strokeWidth={1.5}
            />
          </button>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-[#F4F0E8]/6 pt-6 text-[10px] tracking-[0.22em] uppercase text-[#A5A19A]/60 sm:flex-row">
          <span>
            © 2026 {SITE_CONFIG.brand} — {SITE_CONFIG.photographer}
          </span>
          <span>
            Languages: {SITE_CONFIG.languages.join(' · ')}
          </span>
          <span>{SITE_CONFIG.locationBadge}</span>
        </div>
      </div>
    </footer>
  );
}
