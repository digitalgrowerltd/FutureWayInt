import { useState } from 'react';
import { ArrowRight, Globe, Phone } from 'lucide-react';
import { AGENCY_INFO } from '../data/visaPrograms';

interface HeroProps {
  onStartConsultation: () => void;
}

const HERO_METRICS = [
  {
    value: '12+ Years',
    label: 'Trusted Migration & Visa Consultancy',
    accent: 'text-[#F5B82E]',
  },
  {
    value: 'Bulgaria · 3-Yr TRC',
    label: 'Warehouse, Restaurant, Slaughterhouse, Construction & Agriculture',
    accent: 'text-[#38BDF8]',
  },
  {
    value: 'Moldova & Fiji',
    label: 'Garment, Electrician, Welder, Kitchen Helper & Dishwasher',
    accent: 'text-[#34D399]',
  },
  {
    value: 'Europe & 5 Asian Hubs',
    label: 'Thailand, Dubai, Singapore, Saudi Arabia & Malaysia',
    accent: 'text-[#FB923C]',
  },
];

export function Hero({ onStartConsultation }: HeroProps) {
  const [wallpaperError, setWallpaperError] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#081A35] border-b border-[#1D3C68]"
    >
      {/* Full-bleed European Country Wallpaper Backdrop */}
      {!wallpaperError && (
        <img
          src={AGENCY_INFO.heroWallpaperUrl}
          alt="European city skyline at golden sunset"
          referrerPolicy="no-referrer"
          onError={() => setWallpaperError(true)}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
      )}

      {/* Measured contrast scrim so white typography and colorful accents pop cleanly */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#061327]/95 via-[#071832]/82 to-[#092144]/45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#061327] via-transparent to-[#061327]/50"
      />

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-12 lg:pt-20 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          {/* Left Column: Core Proposition */}
          <div className="lg:col-span-8">
            <p className="text-sm font-semibold text-[#F5B82E] tracking-wide mb-4">
              {AGENCY_INFO.name} · 12+ Years of Experience
            </p>

            <h1
              className="font-display font-bold tracking-tight text-white leading-[1.08] mb-6 drop-shadow-sm"
              style={{
                fontSize: 'clamp(2.25rem, 4.2vw, 3.85rem)',
                textWrap: 'balance',
              }}
            >
              Safe Migration Routes to{' '}
              <span className="text-[#F5B82E]">Europe</span>, Fiji &amp; Asia
            </h1>

            <p className="text-base sm:text-lg text-slate-100 tracking-[0.01em] leading-relaxed max-w-2xl mb-8">
              Trusted for over 12 years, we guide Bangladeshi workers and travelers through lawful
              work permits, 3-year TRC pathways in Bulgaria, skilled trade visas for Moldova and
              Fiji, all categories of European visas, and key Asian destinations.
            </p>

            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              <button
                type="button"
                onClick={onStartConsultation}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-bold text-[#071426] bg-[#F5B82E] hover:bg-[#FFD15C] rounded-lg shadow-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Request Visa Consultation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href={AGENCY_INFO.phoneHref}
                className="inline-flex items-center gap-2.5 px-5 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#0B2344]/85 hover:bg-[#133361] border border-[#2C538A] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B82E]"
              >
                <Phone className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
                <span className="font-mono tabular-nums">{AGENCY_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Compact European Gateway Highlight (No giant logo) */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl bg-[#091E3C]/88 backdrop-blur-md border border-[#284D82] p-6 text-white space-y-4">
              <div className="flex items-center justify-between text-xs font-semibold text-[#38BDF8]">
                <span className="inline-flex items-center gap-1.5">
                  <Globe className="w-4 h-4" aria-hidden="true" />
                  <span>All Europe &amp; Global Visas</span>
                </span>
                <span className="font-mono text-[#F5B82E] tabular-nums">12+ Yrs</span>
              </div>

              <p className="font-display text-lg font-bold leading-snug text-white">
                &ldquo;{AGENCY_INFO.tagline}&rdquo;
              </p>

              <div className="pt-3 border-t border-white/15 grid grid-cols-2 gap-3 text-xs text-slate-200">
                <div>
                  <div className="font-semibold text-[#F5B82E]">Europe Focus</div>
                  <div>Bulgaria 3-Yr TRC · Moldova · Schengen</div>
                </div>
                <div>
                  <div className="font-semibold text-[#34D399]">Pacific &amp; Asia</div>
                  <div>Fiji · Dubai · Singapore · Saudi · Malaysia · Thailand</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Key Facts Strip */}
        <div className="mt-10 rounded-xl bg-[#081A34]/90 backdrop-blur-md border border-[#234576] p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {HERO_METRICS.map((item) => (
            <div key={item.value} className="space-y-1">
              <div className={`font-display text-lg font-bold tabular-nums ${item.accent}`}>
                {item.value}
              </div>
              <p className="text-sm text-slate-200 leading-snug">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
