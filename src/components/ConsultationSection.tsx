import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  MessageSquare,
  Phone,
} from 'lucide-react';
import { AGENCY_INFO, VISA_PROGRAMS } from '../data/visaPrograms';
import { SPECIAL_GUIDANCE_CATEGORIES } from '../data/servicesData';

interface ConsultationSectionProps {
  selectedCountry: string;
  selectedRole: string;
  selectedService: string;
  onCountryChange: (country: string) => void;
  onRoleChange: (role: string) => void;
  onServiceChange: (service: string) => void;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  country?: string;
}

export function ConsultationSection({
  selectedCountry,
  selectedRole,
  selectedService,
  onCountryChange,
  onRoleChange,
  onServiceChange,
}: ConsultationSectionProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (submitted) {
      successHeadingRef.current?.focus({ preventScroll: true });
      successHeadingRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [submitted]);

  const activeProgram = VISA_PROGRAMS.find((p) => p.country === selectedCountry);
  const availableRoles = activeProgram ? activeProgram.roles : [];

  useEffect(() => {
    if (selectedRole && availableRoles.length > 0 && !availableRoles.includes(selectedRole)) {
      onRoleChange(availableRoles[0]);
    }
  }, [selectedCountry, selectedRole, availableRoles, onRoleChange]);

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(AGENCY_INFO.phoneDisplay);
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2400);
    } catch {
      setCopiedPhone(false);
    }
  };

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const digitsOnly = phone.replace(/[^\d+]/g, '');
    if (!digitsOnly || digitsOnly.length < 8) {
      nextErrors.phone = 'Please provide a valid phone or WhatsApp number.';
    }
    if (!selectedCountry) {
      nextErrors.country = 'Please choose your destination country.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  const whatsappMessage = encodeURIComponent(
    `Hello Future Way International, my name is ${fullName.trim() || 'Applicant'}. I am inquiring about ${selectedCountry}${
      selectedRole ? ` (${selectedRole})` : ''
    }${selectedService ? ` — Service: ${selectedService}` : ''}.${
      notes.trim() ? ` Details: ${notes.trim()}` : ''
    }`
  );

  return (
    <section
      id="consultation"
      className="bg-gradient-to-b from-[#082238] to-[#071A2E] py-16 lg:py-24 border-b border-[#1A4366]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Contact Channels */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-sm font-semibold text-[#F5B82E] mb-2">
                Direct Consultation Desk
              </p>
              <h2
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white mb-4"
                style={{ textWrap: 'balance' }}
              >
                Speak With Our Visa Advisors Directly
              </h2>
              <p className="text-base text-slate-200 tracking-[0.01em] leading-relaxed">
                Whether you are applying for a Bulgaria 3-year TRC work permit, a trade role in
                Moldova or Fiji, or travel and employment visas across Europe and Asia, our team is
                ready to assess your eligibility.
              </p>
            </div>

            <div className="rounded-xl bg-[#0E314F] border border-[#245A85] text-white p-6 sm:p-7 space-y-6">
              <div>
                <div className="text-xs font-semibold text-[#38BDF8] mb-1.5">
                  Phone &amp; WhatsApp Hotline
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={AGENCY_INFO.phoneHref}
                    className="inline-flex items-center gap-2.5 font-mono text-xl sm:text-2xl font-semibold text-white hover:text-[#F5B82E] transition-colors tabular-nums"
                  >
                    <Phone className="w-5 h-5 text-[#F5B82E]" aria-hidden="true" />
                    <span>{AGENCY_INFO.phoneDisplay}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyPhone}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-[#17466E] hover:bg-[#1E588A] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B82E]"
                  >
                    {copiedPhone ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#34D399]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy Number</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-5 border-t border-white/15">
                <div className="text-xs font-semibold text-[#38BDF8] mb-2">
                  Official Facebook Page
                </div>
                <a
                  href={AGENCY_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#F5B82E] hover:text-white transition-colors break-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B82E]"
                >
                  <span>facebook.com/futerwayinternational4</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <div className="pt-5 border-t border-white/15 text-xs text-slate-200 leading-relaxed">
                {AGENCY_INFO.name} · Trusted Migration &amp; Visa Consultant for Bangladeshi
                Workers (12+ Years Experience).
              </div>
            </div>
          </div>

          {/* Right Column: Validated Inquiry Form on Rich Sapphire Surface */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-[#245A85] bg-[#0D2C4A] p-6 sm:p-8">
              {submitted ? (
                <div className="py-6 space-y-6">
                  <div className="flex items-start gap-3.5">
                    <CheckCircle2
                      className="w-7 h-7 text-[#34D399] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3
                        ref={successHeadingRef}
                        tabIndex={-1}
                        className="font-display text-xl font-bold text-white scroll-mt-24 focus:outline-none"
                      >
                        Consultation Request Prepared
                      </h3>
                      <p className="text-sm sm:text-base text-slate-200 mt-1 leading-relaxed">
                        Thank you, <span className="font-semibold text-[#F5B82E]">{fullName}</span>.
                        Your inquiry for{' '}
                        <span className="font-semibold text-[#38BDF8]">{selectedCountry}</span>
                        {selectedRole ? ` (${selectedRole})` : ''} is ready. Connect with our
                        desk directly via WhatsApp or phone to confirm your document review slot.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-lg bg-[#071A2E] border border-[#214D73] p-4 text-sm text-slate-100 space-y-1.5">
                    <div>
                      <span className="font-medium text-slate-400">Applicant:</span> {fullName}
                    </div>
                    <div>
                      <span className="font-medium text-slate-400">Phone:</span>{' '}
                      <span className="font-mono tabular-nums">{phone}</span>
                    </div>
                    <div>
                      <span className="font-medium text-slate-400">Destination:</span>{' '}
                      {selectedCountry}
                    </div>
                    {selectedRole && (
                      <div>
                        <span className="font-medium text-slate-400">Category / Role:</span>{' '}
                        {selectedRole}
                      </div>
                    )}
                    {selectedService && (
                      <div>
                        <span className="font-medium text-slate-400">Service Guidance:</span>{' '}
                        {selectedService}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={`${AGENCY_INFO.whatsappHref}?text=${whatsappMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-[#071426] bg-[#F5B82E] hover:bg-[#FFD15C] rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      <MessageSquare className="w-4 h-4" aria-hidden="true" />
                      <span>Send Details on WhatsApp</span>
                    </a>

                    <a
                      href={AGENCY_INFO.phoneHref}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#13385C] border border-[#2A6291] hover:bg-[#1B4A78] rounded-lg transition-colors whitespace-nowrap shrink-0"
                    >
                      <Phone className="w-4 h-4 text-[#38BDF8]" aria-hidden="true" />
                      <span>Call {AGENCY_INFO.phoneDisplay}</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setNotes('');
                      }}
                      className="px-4 py-3 text-sm font-medium text-slate-300 hover:text-white transition-colors cursor-pointer"
                    >
                      Edit Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">
                      Request a Visa Assessment
                    </h3>
                    <p className="text-sm text-slate-200 mt-1">
                      Select your destination and trade role to receive required document guidelines.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="applicant-name"
                        className="block text-sm font-medium text-slate-100 mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="applicant-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                        }}
                        placeholder="e.g. Md. Karim Hossain"
                        autoComplete="name"
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'applicant-name-error' : undefined}
                        className={`w-full px-3.5 py-2.5 text-sm bg-[#071A2E] border rounded-lg text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#F5B82E] ${
                          errors.fullName ? 'border-red-400' : 'border-[#265682]'
                        }`}
                      />
                      {errors.fullName && (
                        <p
                          id="applicant-name-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-300"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="applicant-phone"
                        className="block text-sm font-medium text-slate-100 mb-1.5"
                      >
                        Phone / WhatsApp Number
                      </label>
                      <input
                        id="applicant-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        placeholder="+880 1XXX-XXXXXX"
                        autoComplete="tel"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'applicant-phone-error' : undefined}
                        className={`w-full px-3.5 py-2.5 text-sm bg-[#071A2E] border rounded-lg text-white placeholder:text-slate-400 font-mono tabular-nums focus:outline-none focus:ring-2 focus:ring-[#F5B82E] ${
                          errors.phone ? 'border-red-400' : 'border-[#265682]'
                        }`}
                      />
                      {errors.phone && (
                        <p
                          id="applicant-phone-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-300"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="target-country"
                        className="block text-sm font-medium text-slate-100 mb-1.5"
                      >
                        Target Country
                      </label>
                      <select
                        id="target-country"
                        value={selectedCountry}
                        onChange={(e) => {
                          const nextCountry = e.target.value;
                          onCountryChange(nextCountry);
                          const match = VISA_PROGRAMS.find((p) => p.country === nextCountry);
                          onRoleChange(match?.roles[0] ?? '');
                          if (errors.country) setErrors((prev) => ({ ...prev, country: undefined }));
                        }}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#071A2E] border border-[#265682] rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#F5B82E]"
                      >
                        {VISA_PROGRAMS.map((program) => (
                          <option key={program.id} value={program.country}>
                            {program.country} ({program.visaCategory})
                          </option>
                        ))}
                      </select>
                      {errors.country && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-300">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.country}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="job-category"
                        className="block text-sm font-medium text-slate-100 mb-1.5"
                      >
                        Job Category / Visa Track
                      </label>
                      <select
                        id="job-category"
                        value={selectedRole}
                        onChange={(e) => onRoleChange(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#071A2E] border border-[#265682] rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#F5B82E]"
                      >
                        {availableRoles.map((role) => (
                          <option key={role} value={role}>
                            {role}
                          </option>
                        ))}
                        <option value="Other / General Inquiry">Other / General Inquiry</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="service-guidance"
                      className="block text-sm font-medium text-slate-100 mb-1.5"
                    >
                      Service &amp; Special Guidance Category
                    </label>
                    <select
                      id="service-guidance"
                      value={selectedService}
                      onChange={(e) => onServiceChange(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#071A2E] border border-[#265682] rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#F5B82E]"
                    >
                      {SPECIAL_GUIDANCE_CATEGORIES.map((cat) => (
                        <option key={cat.id} value={cat.title}>
                          {cat.number}. {cat.title}
                        </option>
                      ))}
                      {selectedService &&
                        !SPECIAL_GUIDANCE_CATEGORIES.some((c) => c.title === selectedService) && (
                          <option value={selectedService}>{selectedService}</option>
                        )}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="applicant-notes"
                      className="block text-sm font-medium text-slate-100 mb-1.5"
                    >
                      Experience or Passport Notes (Optional)
                    </label>
                    <textarea
                      id="applicant-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Share your trade experience, passport validity, or preferred departure timeline..."
                      className="w-full px-3.5 py-2.5 text-sm bg-[#071A2E] border border-[#265682] rounded-lg text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#F5B82E]"
                    />
                  </div>

                  <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center px-6 py-3 text-sm font-bold text-[#071426] bg-[#F5B82E] hover:bg-[#FFD15C] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      Prepare Consultation Inquiry
                    </button>
                    <span className="text-xs text-slate-300">
                      Direct phone support: {AGENCY_INFO.phoneDisplay}
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
