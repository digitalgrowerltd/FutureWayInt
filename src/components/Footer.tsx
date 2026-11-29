import { ExternalLink, Phone } from 'lucide-react';
import { AGENCY_INFO } from '../data/visaPrograms';

const FOOTER_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'Country', href: '#destinations' },
  { label: 'Our Services', href: '#services' },
  { label: 'Our Special Guidance', href: '#special-guidance' },
  { label: 'About Us', href: '#about-us' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050F1E] border-t border-[#1B3761] text-slate-300 py-12">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-8 border-b border-white/10">
          <div className="flex items-center gap-4">
            <img
              src={AGENCY_INFO.logoUrl}
              alt="Future Way International Tours & Travels logo"
              referrerPolicy="no-referrer"
              className="w-14 h-14 object-contain shrink-0"
            />
            <div>
              <div className="font-display text-lg font-bold text-white">
                {AGENCY_INFO.name}
              </div>
              <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                {AGENCY_INFO.tagline}
              </p>
            </div>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-5 text-sm"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-slate-300 hover:text-[#E5B94E] transition-colors whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-6 text-sm">
            <a
              href={AGENCY_INFO.phoneHref}
              className="inline-flex items-center gap-2 text-white hover:text-[#E5B94E] transition-colors font-mono tabular-nums whitespace-nowrap shrink-0"
            >
              <Phone className="w-4 h-4 text-[#E5B94E]" aria-hidden="true" />
              <span>{AGENCY_INFO.phoneDisplay}</span>
            </a>

            <a
              href={AGENCY_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-slate-200 hover:text-[#E5B94E] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Facebook Page</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            &copy; {currentYear} {AGENCY_INFO.name}. All rights reserved.
          </div>
          <div>
            Bulgaria (3-Yr TRC) · Moldova · Fiji · All Europe · Thailand · Dubai · Singapore ·
            Saudi Arabia · Malaysia
          </div>
        </div>
      </div>
    </footer>
  );
}
