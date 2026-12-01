import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { VisaCatalog } from './components/VisaCatalog';
import { ProcessSection } from './components/ProcessSection';
import { ConsultationSection } from './components/ConsultationSection';
import { Footer } from './components/Footer';
import { VISA_PROGRAMS } from './data/visaPrograms';
import { SPECIAL_GUIDANCE_CATEGORIES } from './data/servicesData';

export default function App() {
  const [selectedCountry, setSelectedCountry] = useState<string>(VISA_PROGRAMS[0].country);
  const [selectedRole, setSelectedRole] = useState<string>(VISA_PROGRAMS[0].roles[0]);
  const [selectedService, setSelectedService] = useState<string>(
    SPECIAL_GUIDANCE_CATEGORIES[0].title
  );
  const [activeGuidanceId, setActiveGuidanceId] = useState<string>(
    SPECIAL_GUIDANCE_CATEGORIES[0].id
  );
  const [activeCountryFilter, setActiveCountryFilter] = useState<string | null>(null);

  const scrollToSection = (id: string) => {
    // Wait for pending layout changes (e.g. the mobile menu closing) before measuring.
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    });
  };

  const handleSelectProgram = (country: string, role?: string) => {
    setSelectedCountry(country);
    const program = VISA_PROGRAMS.find((p) => p.country === country);
    if (role) {
      setSelectedRole(role);
    } else if (program && program.roles.length > 0) {
      setSelectedRole(program.roles[0]);
    } else {
      setSelectedRole('');
    }
    scrollToSection('consultation');
  };

  const handleSelectCountryFromMenu = (country: string) => {
    setActiveCountryFilter(country);
    setSelectedCountry(country);
    const program = VISA_PROGRAMS.find((p) => p.country === country);
    if (program && program.roles.length > 0) {
      setSelectedRole(program.roles[0]);
    }
    scrollToSection('destinations');
  };

  const handleSelectGuidanceFromMenu = (guidanceId: string) => {
    setActiveGuidanceId(guidanceId);
    const matched = SPECIAL_GUIDANCE_CATEGORIES.find((c) => c.id === guidanceId);
    if (matched) {
      setSelectedService(matched.title);
    }
    scrollToSection('special-guidance');
  };

  const handleInquireService = (serviceLabel: string) => {
    setSelectedService(serviceLabel);
    scrollToSection('consultation');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#071426] text-slate-100">
      <Navbar
        onBookClick={() => scrollToSection('consultation')}
        onSelectCountryFromMenu={handleSelectCountryFromMenu}
        onSelectGuidanceFromMenu={handleSelectGuidanceFromMenu}
      />
      <main className="flex-1">
        <Hero onStartConsultation={() => scrollToSection('consultation')} />
        <VisaCatalog
          activeCountryFilter={activeCountryFilter}
          onClearCountryFilter={() => setActiveCountryFilter(null)}
          onSelectProgram={handleSelectProgram}
        />
        <ServicesSection
          activeGuidanceId={activeGuidanceId}
          onChangeGuidanceId={setActiveGuidanceId}
          onInquireService={handleInquireService}
        />
        <ProcessSection />
        <ConsultationSection
          selectedCountry={selectedCountry}
          selectedRole={selectedRole}
          selectedService={selectedService}
          onCountryChange={setSelectedCountry}
          onRoleChange={setSelectedRole}
          onServiceChange={setSelectedService}
        />
      </main>
      <Footer />
    </div>
  );
}
