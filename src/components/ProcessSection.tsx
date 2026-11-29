import { AGENCY_INFO, PROCESS_STEPS } from '../data/visaPrograms';

const TRUST_PILLARS = [
  {
    metric: '12+ Years',
    metricColor: 'text-[#F5B82E]',
    title: 'Established Migration Track Record',
    detail:
      'Over a decade of continuous consultancy helping Bangladeshi skilled workers and travelers navigate lawful international employment.',
  },
  {
    metric: '3-Year TRC',
    metricColor: 'text-[#38BDF8]',
    title: 'Long-Term European Residence Support',
    detail:
      'Dedicated guidance for Bulgaria work permits paired with 3-year Temporary Residence Card documentation.',
  },
  {
    metric: '9+ Markets',
    metricColor: 'text-[#34D399]',
    title: 'Europe, Pacific & Asian Coverage',
    detail:
      'Active visa processing across Bulgaria, Moldova, all Europe destinations, Fiji, Thailand, Dubai, Singapore, Saudi Arabia, and Malaysia.',
  },
];

export function ProcessSection() {
  return (
    <section
      id="about-us"
      className="bg-gradient-to-b from-[#0E1E3C] to-[#0A1933] py-16 lg:py-24 border-b border-[#203E70]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* About Us & Trust Band */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start pb-16 border-b border-[#203E70]">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#F5B82E] mb-2">
              About Us · 12 Years of Dedicated Service
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white mb-4"
              style={{ textWrap: 'balance' }}
            >
              Built on Transparent Filing and Bangladeshi Worker Welfare
            </h2>
            <p className="text-base text-slate-200 tracking-[0.01em] leading-relaxed">
              &ldquo;{AGENCY_INFO.tagline}&rdquo; Every applicant receives clear eligibility
              guidance, verified documentation checks, and direct communication from initial
              consultation through departure.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {TRUST_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="bg-[#132B54] rounded-xl border border-[#274B85] p-5 flex flex-col justify-between"
              >
                <div>
                  <div
                    className={`font-display text-2xl font-bold tabular-nums mb-2 ${pillar.metricColor}`}
                  >
                    {pillar.metric}
                  </div>
                  <h3 className="font-display text-base font-semibold text-white mb-2">
                    {pillar.title}
                  </h3>
                </div>
                <p className="text-sm text-slate-200 leading-relaxed">{pillar.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 4-Step Editorial Process */}
        <div id="process" className="pt-14">
          <div className="max-w-2xl mb-10">
            <p className="text-sm font-semibold text-[#38BDF8] mb-2">How Application Works</p>
            <h2
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              Four Structured Steps from Consultation to Departure
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="bg-[#132B54] rounded-xl border border-[#274B85] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="font-mono text-sm font-bold text-[#F5B82E] tabular-nums mb-3">
                    {step.number}.
                  </div>
                  <h3 className="font-display text-lg font-bold text-white mb-2.5">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-200 leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
