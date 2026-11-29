import { useState } from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2, LayoutGrid, List } from 'lucide-react';
import { CORE_SERVICES, SPECIAL_GUIDANCE_CATEGORIES } from '../data/servicesData';

interface ServicesSectionProps {
  activeGuidanceId: string;
  onChangeGuidanceId: (id: string) => void;
  onInquireService: (serviceLabel: string) => void;
}

const SERVICE_CARD_ACCENTS = [
  'text-[#F5B82E]',
  'text-[#34D399]',
  'text-[#38BDF8]',
  'text-[#FB923C]',
  'text-[#A78BFA]',
  'text-[#2DD4BF]',
];

export function ServicesSection({
  activeGuidanceId,
  onChangeGuidanceId,
  onInquireService,
}: ServicesSectionProps) {
  const [showAllCategories, setShowAllCategories] = useState(false);

  const activeCategory =
    SPECIAL_GUIDANCE_CATEGORIES.find((c) => c.id === activeGuidanceId) ??
    SPECIAL_GUIDANCE_CATEGORIES[0];

  return (
    <>
      {/* 6 Core Service Divisions — Deep Emerald-Teal Canvas */}
      <section
        id="services"
        className="bg-gradient-to-b from-[#082A36] to-[#0B3442] py-16 lg:py-20 border-b border-[#1A5263]"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-semibold text-[#34D399] mb-2">Our Services</p>
            <h2
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              Complete Migration, Work Permit, Study &amp; Travel Consultancy
            </h2>
            <p className="text-base text-slate-200 tracking-[0.01em] mt-3 leading-relaxed">
              Six core consultancy divisions backed by 12+ years of practical filing experience across
              Europe, Fiji, and Asian destinations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORE_SERVICES.map((service, idx) => {
              const accentClass = SERVICE_CARD_ACCENTS[idx % SERVICE_CARD_ACCENTS.length];
              return (
                <div
                  key={service.id}
                  className="rounded-xl border border-[#1E5B6E] bg-[#0E3A4A] p-6 flex flex-col justify-between hover:border-[#34D399]/70 transition-colors"
                >
                  <div>
                    <div className={`font-mono text-xs font-bold tabular-nums mb-2 ${accentClass}`}>
                      0{idx + 1}.
                    </div>
                    <h3 className="font-display text-lg font-bold text-white mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-200 leading-relaxed mb-5">
                      {service.subtitle}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => {
                        setShowAllCategories(false);
                        onChangeGuidanceId(service.targetGuidanceId);
                        const el = document.getElementById('special-guidance');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-white hover:text-[#34D399] transition-colors cursor-pointer"
                    >
                      <span>Explore Guidance</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onInquireService(service.title)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#F5B82E] hover:text-white transition-colors cursor-pointer"
                    >
                      <span>Inquire</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Special Guidance: All 10 Specialized Categories — Royal Indigo Canvas */}
      <section
        id="special-guidance"
        className="bg-gradient-to-b from-[#131C42] to-[#192452] py-16 lg:py-24 border-b border-[#2C3A7A]"
      >
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#2C3A7A]">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#F5B82E] mb-2">
                Our Special Guidance · 10 Core Programs
              </p>
              <h2
                className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white"
                style={{ textWrap: 'balance' }}
              >
                End-to-End Visa, Documentation, Employment &amp; Post-Visa Support
              </h2>
              <p className="text-base text-slate-200 tracking-[0.01em] mt-3 leading-relaxed">
                Browse each of our 10 specialized service categories below, or switch to the full
                overview to inspect every individual support service we provide.
              </p>
            </div>

            <div className="inline-flex items-center gap-1 p-1 bg-[#0C1330] border border-[#2C3A7A] rounded-lg self-start lg:self-auto">
              <button
                type="button"
                onClick={() => setShowAllCategories(false)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  !showAllCategories
                    ? 'bg-[#F5B82E] text-[#071426] font-bold'
                    : 'text-slate-200 hover:text-white hover:bg-[#1B275C]'
                }`}
              >
                <List className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Focused Explorer</span>
              </button>
              <button
                type="button"
                onClick={() => setShowAllCategories(true)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  showAllCategories
                    ? 'bg-[#F5B82E] text-[#071426] font-bold'
                    : 'text-slate-200 hover:text-white hover:bg-[#1B275C]'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Show All 10 Categories</span>
              </button>
            </div>
          </div>

          {!showAllCategories ? (
            <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Sidebar: 10 Category Selector Tabs */}
              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                {SPECIAL_GUIDANCE_CATEGORIES.map((category) => {
                  const isActive = category.id === activeCategory.id;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => onChangeGuidanceId(category.id)}
                      className={`w-full text-left px-4 py-3 rounded-xl border transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                        isActive
                          ? 'bg-[#F5B82E] text-[#071426] border-[#F5B82E]'
                          : 'bg-[#1B2759] text-white border-[#2F3F84] hover:border-[#38BDF8]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`font-mono text-xs font-bold tabular-nums shrink-0 ${
                            isActive ? 'text-[#071426]' : 'text-[#F5B82E]'
                          }`}
                        >
                          {category.number}.
                        </span>
                        <span className="text-sm font-semibold truncate">{category.title}</span>
                      </div>
                      <span
                        className={`font-mono text-xs tabular-nums shrink-0 ${
                          isActive ? 'text-[#071426]/80 font-bold' : 'text-slate-300'
                        }`}
                      >
                        {category.items.length}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Right Panel: Active Category Full Checklist */}
              <div className="lg:col-span-7 bg-[#1B2759] rounded-2xl border border-[#324591] p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/15">
                  <div>
                    <div className="text-xs font-semibold text-[#38BDF8] mb-1">
                      Category {activeCategory.number} of 10 · {activeCategory.items.length}{' '}
                      Services
                    </div>
                    <h3 className="font-display text-2xl font-bold text-white">
                      {activeCategory.title}
                    </h3>
                    <p className="text-sm sm:text-base text-slate-200 mt-1.5 leading-relaxed">
                      {activeCategory.summary}
                    </p>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeCategory.items.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => onInquireService(`${activeCategory.title} — ${item}`)}
                      className="text-left p-3.5 rounded-lg border border-[#324591] bg-[#11193D] hover:bg-[#0D1433] hover:border-[#F5B82E] transition-colors flex items-start justify-between gap-2.5 cursor-pointer group"
                    >
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="w-4 h-4 text-[#34D399] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span className="text-sm font-medium text-white group-hover:text-[#F5B82E] leading-snug">
                          {item}
                        </span>
                      </div>
                      <ArrowUpRight
                        className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#F5B82E] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-slate-300">
                    Click any service item above to pre-fill your consultation inquiry.
                  </span>
                  <button
                    type="button"
                    onClick={() => onInquireService(activeCategory.title)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-[#071426] bg-[#F5B82E] hover:bg-[#FFD15C] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Request {activeCategory.title}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Full 10-Category Directory View */
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
              {SPECIAL_GUIDANCE_CATEGORIES.map((category) => (
                <article
                  key={category.id}
                  className="bg-[#1B2759] rounded-xl border border-[#324591] p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-3 mb-2">
                      <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                        <span className="font-mono text-[#F5B82E] mr-2 tabular-nums">
                          {category.number}.
                        </span>
                        {category.title}
                      </h3>
                      <span className="font-mono text-xs text-[#38BDF8] tabular-nums shrink-0">
                        {category.items.length} items
                      </span>
                    </div>
                    <p className="text-sm text-slate-200 mb-4">{category.summary}</p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-sm text-slate-100 mb-6">
                      {category.items.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="text-[#34D399] font-bold" aria-hidden="true">
                            &mdash;
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex justify-end">
                    <button
                      type="button"
                      onClick={() => onInquireService(category.title)}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#F5B82E] hover:text-white transition-colors cursor-pointer"
                    >
                      <span>Consult on {category.title}</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
