import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { AGENCY_INFO, VISA_PROGRAMS } from '../data/visaPrograms';
import { CORE_SERVICES, SPECIAL_GUIDANCE_CATEGORIES } from '../data/servicesData';

interface NavbarProps {
  onBookClick: () => void;
  onSelectCountryFromMenu: (country: string) => void;
  onSelectGuidanceFromMenu: (guidanceId: string) => void;
}

type DropdownKey = 'services' | 'country' | 'guidance' | null;

export function Navbar({
  onBookClick,
  onSelectCountryFromMenu,
  onSelectGuidanceFromMenu,
}: NavbarProps) {
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<DropdownKey>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const scrollToSection = (selector: string) => {
    setOpenDropdown(null);
    setMobileOpen(false);
    // Wait for the mobile drawer to collapse so the target position is measured correctly.
    requestAnimationFrame(() => {
      document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
    });
  };

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 w-full bg-[#07162B]/95 backdrop-blur-md border-b border-[#1D3C68]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-6">
        {/* Zone 1: Top-left compact logo + wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('#top');
          }}
          className="flex items-center gap-2.5 min-w-0 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5B82E]"
        >
          <img
            src={AGENCY_INFO.logoUrl}
            alt="Future Way International Tours & Travels logo"
            referrerPolicy="no-referrer"
            className="w-10 h-10 object-contain shrink-0"
          />
          <span className="font-display text-sm sm:text-base lg:text-[17px] font-bold tracking-tight text-white truncate max-w-[215px] sm:max-w-none">
            Future Way International Tours
          </span>
        </a>

        {/* Zone 2: Main menu */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-5 text-sm font-medium text-slate-200"
        >
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#top');
            }}
            className="py-2 border-b-2 border-transparent hover:border-[#F5B82E] hover:text-[#F5B82E] transition-colors whitespace-nowrap shrink-0"
          >
            Home
          </a>

          {/* Our Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('services')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              aria-expanded={openDropdown === 'services'}
              onClick={() =>
                setOpenDropdown((prev) => (prev === 'services' ? null : 'services'))
              }
              className="inline-flex items-center gap-1 py-2 border-b-2 border-transparent hover:border-[#F5B82E] hover:text-[#F5B82E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Our Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openDropdown === 'services' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {openDropdown === 'services' && (
              <div className="absolute left-0 top-full pt-2 w-[540px]">
                <div className="bg-[#0C213F] rounded-xl border border-[#274B7E] shadow-2xl p-4 grid grid-cols-2 gap-2">
                  {CORE_SERVICES.map((service) => (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => {
                        setOpenDropdown(null);
                        onSelectGuidanceFromMenu(service.targetGuidanceId);
                      }}
                      className="text-left p-3 rounded-lg hover:bg-[#14305A] transition-colors cursor-pointer group"
                    >
                      <div className="text-sm font-bold text-white group-hover:text-[#F5B82E] transition-colors">
                        {service.title}
                      </div>
                      <div className="text-xs text-slate-300 mt-0.5 leading-snug">
                        {service.subtitle}
                      </div>
                    </button>
                  ))}
                  <div className="col-span-2 pt-2.5 mt-1 border-t border-white/10 flex items-center justify-between px-2">
                    <span className="text-xs text-slate-300">
                      6 Core Divisions · 10 Detailed Service Categories
                    </span>
                    <button
                      type="button"
                      onClick={() => scrollToSection('#services')}
                      className="text-xs font-semibold text-[#F5B82E] hover:text-white cursor-pointer"
                    >
                      View All Services &rarr;
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Country Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('country')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              aria-expanded={openDropdown === 'country'}
              onClick={() =>
                setOpenDropdown((prev) => (prev === 'country' ? null : 'country'))
              }
              className="inline-flex items-center gap-1 py-2 border-b-2 border-transparent hover:border-[#F5B82E] hover:text-[#F5B82E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Country</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openDropdown === 'country' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {openDropdown === 'country' && (
              <div className="absolute left-0 top-full pt-2 w-[480px]">
                <div className="bg-[#0C213F] rounded-xl border border-[#274B7E] shadow-2xl p-4">
                  <div className="text-xs font-semibold text-[#38BDF8] px-2 pb-2 border-b border-white/10 mb-2">
                    Europe, Pacific &amp; Asia Visa Destinations
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {VISA_PROGRAMS.map((program) => (
                      <button
                        key={program.id}
                        type="button"
                        onClick={() => {
                          setOpenDropdown(null);
                          onSelectCountryFromMenu(program.country);
                        }}
                        className="text-left px-3 py-2 rounded-lg hover:bg-[#14305A] transition-colors cursor-pointer group flex items-center justify-between gap-2"
                      >
                        <div>
                          <div className="text-sm font-semibold text-white group-hover:text-[#F5B82E]">
                            {program.country}
                          </div>
                          <div className="text-[11px] text-slate-300">
                            {program.regionLabel}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Our Special Guidance Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('guidance')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              aria-expanded={openDropdown === 'guidance'}
              onClick={() =>
                setOpenDropdown((prev) => (prev === 'guidance' ? null : 'guidance'))
              }
              className="inline-flex items-center gap-1 py-2 border-b-2 border-transparent hover:border-[#F5B82E] hover:text-[#F5B82E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Our Special Guidance</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openDropdown === 'guidance' ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {openDropdown === 'guidance' && (
              <div className="absolute right-0 top-full pt-2 w-[620px]">
                <div className="bg-[#0C213F] rounded-xl border border-[#274B7E] shadow-2xl p-4">
                  <div className="text-xs font-semibold text-[#38BDF8] px-2 pb-2 border-b border-white/10 mb-2">
                    10 Specialized Service Guidance Programs
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {SPECIAL_GUIDANCE_CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => {
                          setOpenDropdown(null);
                          onSelectGuidanceFromMenu(cat.id);
                        }}
                        className="text-left px-3 py-2 rounded-lg hover:bg-[#14305A] transition-colors cursor-pointer group flex items-start gap-2.5"
                      >
                        <span className="font-mono text-xs font-semibold text-[#F5B82E] tabular-nums mt-0.5">
                          {cat.number}.
                        </span>
                        <span className="text-xs sm:text-sm font-medium text-slate-100 group-hover:text-[#F5B82E] leading-snug">
                          {cat.title}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <a
            href="#about-us"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#about-us');
            }}
            className="py-2 border-b-2 border-transparent hover:border-[#F5B82E] hover:text-[#F5B82E] transition-colors whitespace-nowrap shrink-0"
          >
            About Us
          </a>
        </nav>

        {/* Zone 3: 1 primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 text-sm font-bold text-[#071426] bg-[#F5B82E] hover:bg-[#FFD15C] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Book Consultation
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-white hover:bg-[#132E53] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#1D3C68] bg-[#091A34] max-h-[80vh] overflow-y-auto px-4 py-4 space-y-2">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#top');
            }}
            className="block px-3 py-2.5 text-base font-semibold text-white hover:bg-[#132E53] rounded-lg"
          >
            Home
          </a>

          {/* Mobile Our Services */}
          <div className="border-t border-white/10 pt-1">
            <button
              type="button"
              onClick={() =>
                setMobileSection((prev) => (prev === 'services' ? null : 'services'))
              }
              aria-expanded={mobileSection === 'services'}
              className="w-full flex items-center justify-between px-3 py-2.5 text-base font-semibold text-white hover:bg-[#132E53] rounded-lg cursor-pointer"
            >
              <span>Our Services</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  mobileSection === 'services' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {mobileSection === 'services' && (
              <div className="pl-3 pr-1 py-2 space-y-1.5">
                {CORE_SERVICES.map((service) => (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onSelectGuidanceFromMenu(service.targetGuidanceId);
                    }}
                    className="w-full text-left px-3 py-2 rounded-lg bg-[#112A4E] hover:bg-[#18396B] cursor-pointer"
                  >
                    <div className="text-sm font-bold text-[#F5B82E]">{service.title}</div>
                    <div className="text-xs text-slate-300">{service.subtitle}</div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Mobile Country */}
          <div className="border-t border-white/10 pt-1">
            <button
              type="button"
              onClick={() =>
                setMobileSection((prev) => (prev === 'country' ? null : 'country'))
              }
              aria-expanded={mobileSection === 'country'}
              className="w-full flex items-center justify-between px-3 py-2.5 text-base font-semibold text-white hover:bg-[#132E53] rounded-lg cursor-pointer"
            >
              <span>Country</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  mobileSection === 'country' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {mobileSection === 'country' && (
              <div className="pl-3 pr-1 py-2 grid grid-cols-2 gap-1.5">
                {VISA_PROGRAMS.map((program) => (
                  <button
                    key={program.id}
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onSelectCountryFromMenu(program.country);
                    }}
                    className="text-left px-3 py-2 rounded-lg bg-[#112A4E] hover:bg-[#18396B] text-sm font-medium text-white cursor-pointer"
                  >
                    {program.country}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Mobile Our Special Guidance */}
          <div className="border-t border-white/10 pt-1">
            <button
              type="button"
              onClick={() =>
                setMobileSection((prev) => (prev === 'guidance' ? null : 'guidance'))
              }
              aria-expanded={mobileSection === 'guidance'}
              className="w-full flex items-center justify-between px-3 py-2.5 text-base font-semibold text-white hover:bg-[#132E53] rounded-lg cursor-pointer"
            >
              <span>Our Special Guidance</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  mobileSection === 'guidance' ? 'rotate-180' : ''
                }`}
              />
            </button>
            {mobileSection === 'guidance' && (
              <div className="pl-3 pr-1 py-2 space-y-1">
                {SPECIAL_GUIDANCE_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onSelectGuidanceFromMenu(cat.id);
                    }}
                    className="w-full text-left px-3 py-2 rounded-lg bg-[#112A4E] hover:bg-[#18396B] text-sm font-medium text-white cursor-pointer"
                  >
                    {cat.number}. {cat.title}
                  </button>
                ))}
              </div>
            )}
          </div>

          <a
            href="#about-us"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#about-us');
            }}
            className="block px-3 py-2.5 text-base font-semibold text-white hover:bg-[#132E53] rounded-lg border-t border-white/10"
          >
            About Us
          </a>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookClick();
              }}
              className="w-full py-3 px-4 text-sm font-bold text-[#071426] bg-[#F5B82E] hover:bg-[#FFD15C] rounded-lg transition-colors cursor-pointer"
            >
              Book Consultation
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
