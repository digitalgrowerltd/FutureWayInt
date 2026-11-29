import { useState } from 'react';
import { ArrowUpRight, Check, Globe } from 'lucide-react';
import {
  RegionKey,
  VISA_PROGRAMS,
  VisaProgram,
  WORKING_JOB_SHOWCASE,
} from '../data/visaPrograms';

interface VisaCatalogProps {
  activeCountryFilter: string | null;
  onClearCountryFilter: () => void;
  onSelectProgram: (country: string, role?: string) => void;
}

const REGION_TABS: { key: RegionKey; label: string }[] = [
  { key: 'all', label: 'All 9 Countries' },
  { key: 'europe', label: 'Europe Visas' },
  { key: 'fiji', label: 'Fiji' },
  { key: 'asia', label: 'Asia & Middle East' },
];

const REGION_ACCENT: Record<Exclude<RegionKey, 'all'>, string> = {
  europe: 'text-[#F5B82E]',
  fiji: 'text-[#2DD4BF]',
  asia: 'text-[#38BDF8]',
};

function CountryPhoto({ src, alt, country }: { src: string; alt: string; country: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="w-full aspect-[4/3] bg-gradient-to-br from-[#0A1D37] to-[#1A3B6E] flex flex-col items-center justify-center p-4 text-white">
        <Globe className="w-8 h-8 text-[#F5B82E] mb-2" aria-hidden="true" />
        <span className="font-display text-lg font-bold">{country}</span>
      </div>
    );
  }

  return (
    <div className="w-full aspect-[4/3] overflow-hidden bg-[#08172E] relative">
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#061327]/85 via-[#061327]/20 to-transparent"
      />
      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-white">
        <span className="font-display text-xl font-bold drop-shadow-sm">
          {country}
        </span>
      </div>
    </div>
  );
}

export function VisaCatalog({
  activeCountryFilter,
  onClearCountryFilter,
  onSelectProgram,
}: VisaCatalogProps) {
  const [activeRegion, setActiveRegion] = useState<RegionKey>('all');
  const [highlightedRole, setHighlightedRole] = useState<string | null>(null);

  const filteredPrograms = activeCountryFilter
    ? VISA_PROGRAMS.filter((item) => item.country === activeCountryFilter)
    : activeRegion === 'all'
    ? VISA_PROGRAMS
    : VISA_PROGRAMS.filter((item) => item.region === activeRegion);

  const handleRolePick = (program: VisaProgram, role: string) => {
    setHighlightedRole(`${program.id}:${role}`);
    onSelectProgram(program.country, role);
  };

  return (
    <section
      id="destinations"
      className="bg-gradient-to-b from-[#0A1F3E] to-[#0D274D] py-16 lg:py-24 border-b border-[#224475]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Interactive Region Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#224475]">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#F5B82E] mb-2">
              Countries &amp; Working Job Categories
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              Every Destination &amp; Work Visa Category We Process
            </h2>
            <p className="text-base text-slate-200 tracking-[0.01em] mt-3 leading-relaxed">
              Bulgaria, Moldova, Fiji, All Europe, Thailand, Dubai (UAE), Singapore, Saudi Arabia,
              and Malaysia. Select any country or job role to start your assessment.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start lg:self-auto">
            {activeCountryFilter && (
              <button
                type="button"
                onClick={onClearCountryFilter}
                className="px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#071426] bg-[#38BDF8] hover:bg-[#7DD3FC] rounded-lg transition-colors cursor-pointer"
              >
                Showing {activeCountryFilter} · View All 9 Countries
              </button>
            )}

            <div
              role="tablist"
              aria-label="Filter visa destinations by region"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#07162B] border border-[#224475] rounded-lg"
            >
              {REGION_TABS.map((tab) => {
                const isActive = !activeCountryFilter && activeRegion === tab.key;
                return (
                  <button
                    key={tab.key}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => {
                      onClearCountryFilter();
                      setActiveRegion(tab.key);
                    }}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B82E] ${
                      isActive
                        ? 'bg-[#F5B82E] text-[#071426] font-bold'
                        : 'text-slate-200 hover:text-white hover:bg-[#112C54]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* All 9 Countries Grid with Country Photography */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPrograms.map((program) => {
            const isMarquee =
              program.id === 'bulgaria' && activeRegion === 'all' && !activeCountryFilter;
            const regionAccent = REGION_ACCENT[program.region];
            return (
              <article
                key={program.id}
                className={`group rounded-xl border border-[#254B80] bg-[#112C54] overflow-hidden flex flex-col justify-between transition-colors duration-150 hover:border-[#F5B82E]/70 ${
                  isMarquee ? 'md:col-span-2 lg:col-span-2 bg-[#13325F]' : ''
                }`}
              >
                <div>
                  <CountryPhoto
                    src={program.imageUrl}
                    alt={program.imageAlt}
                    country={program.country}
                  />

                  <div className="p-6">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-300 mb-3">
                      <span className={regionAccent}>{program.regionLabel}</span>
                      <span aria-hidden="true">&middot;</span>
                      <span className="text-white font-semibold">{program.visaCategory}</span>
                      <span aria-hidden="true">&middot;</span>
                      <span>{program.permitSummary}</span>
                    </div>

                    <p className="text-sm sm:text-base text-slate-200 tracking-[0.01em] leading-relaxed mb-5">
                      {program.description}
                    </p>

                    <div>
                      <div className="text-xs font-semibold text-[#38BDF8] mb-2.5">
                        Available Positions &amp; Visa Tracks (Click to inquire)
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {program.roles.map((role) => {
                          const isPicked = highlightedRole === `${program.id}:${role}`;
                          return (
                            <button
                              key={role}
                              type="button"
                              onClick={() => handleRolePick(program, role)}
                              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B82E] ${
                                isPicked
                                  ? 'bg-[#F5B82E] text-[#071426] border-[#F5B82E] font-bold'
                                  : 'bg-[#091C38] text-slate-100 border-[#2A528A] hover:border-[#F5B82E] hover:text-[#F5B82E]'
                              }`}
                            >
                              {isPicked && (
                                <Check
                                  className="w-3.5 h-3.5 text-[#071426]"
                                  aria-hidden="true"
                                />
                              )}
                              <span>{role}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-6 py-4 bg-[#0B203F] border-t border-[#224475] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <ul className="space-y-1 text-xs text-slate-200">
                    {program.highlights.slice(0, 2).map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span className="text-[#F5B82E] font-bold" aria-hidden="true">
                          &mdash;
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => onSelectProgram(program.country)}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-bold text-[#071426] bg-[#F5B82E] hover:bg-[#FFD15C] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Apply for {program.country}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Working Job Sectors Visual Gallery */}
        <div className="mt-16 pt-14 border-t border-[#224475]">
          <div className="max-w-2xl mb-8">
            <p className="text-sm font-semibold text-[#2DD4BF] mb-2">
              Overseas Working Sectors
            </p>
            <h3
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              Active Work Visa Trades Across Europe, Fiji &amp; Asia
            </h3>
            <p className="text-sm sm:text-base text-slate-200 tracking-[0.01em] mt-2 leading-relaxed">
              Direct work permit placements for Bangladeshi workers across logistics, hospitality,
              construction trades, food processing, agriculture, and garment manufacturing.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WORKING_JOB_SHOWCASE.map((sector) => (
              <div
                key={sector.id}
                className="group rounded-xl border border-[#254B80] bg-[#0B203F] overflow-hidden flex flex-col justify-between hover:border-[#2DD4BF]/70 transition-colors"
              >
                <div>
                  <div className="w-full aspect-[4/3] overflow-hidden bg-[#071426] relative">
                    <img
                      src={sector.imageUrl}
                      alt={sector.imageAlt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-5">
                    <div className="text-xs font-semibold text-[#2DD4BF] mb-1.5">
                      {sector.countries.join(' · ')}
                    </div>
                    <h4 className="font-display text-lg font-bold text-white mb-1.5">
                      {sector.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                      {sector.subtitle}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectProgram(sector.defaultCountry, sector.defaultRole)}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#13325F] border border-[#2D5894] hover:bg-[#F5B82E] hover:text-[#071426] hover:border-[#F5B82E] rounded-lg transition-colors cursor-pointer"
                  >
                    <span>Inquire About This Trade</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
