import {Check, ShieldCheck} from 'lucide-react';
import {CLINIC_INFO, SERVICES, type PageRoute} from '../data/clinicContent';
import {ClinicImage} from '../components/ClinicImage';

interface ServicesPageProps {
  onNavigate: (page: PageRoute, options?: {sectionId?: string; serviceId?: string}) => void;
}

export function ServicesPage({onNavigate}: ServicesPageProps) {
  function scrollToService(id: string) {
    const el = document.getElementById(id);
    el?.scrollIntoView({behavior: 'smooth', block: 'start'});
  }

  return (
    <div>
      {/* Services Header */}
      <section className="bg-white pb-12 pt-12 lg:pb-16 lg:pt-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#0E6B8A]">Eye Care Services</p>
            <h1 className="mt-3 font-display text-[clamp(2.1rem,3.6vw,3.15rem)] font-medium leading-[1.15] tracking-tight text-[#0B2538]">
              Clear, patient-friendly eye care at every stage of life
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#4A5F70] sm:text-lg">
              Each service below provides a general overview of what a visit at {CLINIC_INFO.name}{' '}
              involves. Specific recommendations depend on an in-person clinical assessment.
            </p>
          </div>

          {/* Interactive quick-jump bar */}
          <nav
            aria-label="Jump to a service"
            className="mt-8 flex flex-wrap gap-2 border-t border-[#DAE4EC] pt-6"
          >
            {SERVICES.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => scrollToService(service.id)}
                className="min-h-[40px] cursor-pointer whitespace-nowrap rounded-lg border border-[#DAE4EC] bg-[#F6F9FB] px-3.5 py-2 text-xs font-medium text-[#0B2538] transition-colors hover:border-[#0E6B8A] hover:bg-[#F0F7FA] hover:text-[#0E6B8A]"
              >
                {service.number}. {service.title}
              </button>
            ))}
          </nav>
        </div>
      </section>

      {/* Detailed Service Sections */}
      <section className="border-t border-[#DAE4EC] bg-[#F6F9FB] py-12 lg:py-20">
        <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6 lg:space-y-16 lg:px-8">
          {SERVICES.map((service, index) => {
            const imageOnRight = index % 2 === 1;
            return (
              <article
                key={service.id}
                id={service.id}
                className="scroll-mt-24 overflow-hidden rounded-xl border border-[#DAE4EC] bg-white"
              >
                <div className="grid lg:grid-cols-12 lg:items-stretch">
                  <div
                    className={`p-6 sm:p-8 lg:col-span-7 lg:p-10 ${
                      imageOnRight ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <p className="text-xs font-medium text-[#9C7128] tabular-nums">
                      {service.number}. {CLINIC_INFO.name}
                    </p>
                    <h2 className="mt-2 font-display text-2xl font-medium tracking-tight text-[#0B2538] sm:text-3xl">
                      {service.title}
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-[#354A5A]">
                      {service.overview}
                    </p>

                    <div className="mt-6">
                      <h3 className="font-sans text-sm font-semibold text-[#0B2538]">
                        What typically happens during your visit
                      </h3>
                      <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#4A5F70]">
                        {service.whatToExpect.map((point, idx) => (
                          <li key={idx} className="flex items-start gap-2.5">
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#0E6B8A]"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 border-t border-[#EEF3F7] pt-5">
                      <p className="text-xs font-semibold text-[#0B2538]">Often helpful for</p>
                      <p className="mt-1 text-sm leading-relaxed text-[#4A5F70]">
                        {service.suitedFor}
                      </p>
                    </div>

                    <div className="mt-7">
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate('contact', {
                            sectionId: 'consultation-form',
                            serviceId: service.id,
                          })
                        }
                        className="inline-flex min-h-[46px] cursor-pointer items-center justify-center rounded-lg bg-[#0E6B8A] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0A5670]"
                      >
                        {service.ctaLabel}
                      </button>
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-5 ${imageOnRight ? 'lg:order-2' : 'lg:order-1'}`}
                  >
                    {service.imageSrc ? (
                      <ClinicImage
                        src={service.imageSrc}
                        alt={service.imageAlt || service.title}
                        aspectClassName="aspect-[16/10] lg:aspect-auto lg:h-full min-h-[260px]"
                        className="h-full"
                        fallbackLabel={service.title}
                      />
                    ) : (
                      <div className="flex h-full min-h-[260px] flex-col justify-between bg-[#0B2538] p-8 text-white">
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-[#284E6A] bg-[#13364F]">
                          <ShieldCheck className="h-6 w-6 text-[#7CC4DD]" aria-hidden="true" />
                        </div>
                        <div className="mt-10">
                          <p className="text-xs font-medium text-[#D9B36B]">
                            Monitoring & Referrals
                          </p>
                          <p className="mt-2 font-display text-2xl font-medium leading-snug text-white">
                            Calm assessment and clear next steps when specialist care is needed.
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}

          <div className="rounded-xl border border-[#DAE4EC] bg-white p-6 sm:p-8">
            <h2 className="font-display text-2xl font-medium text-[#0B2538]">
              Not sure which service to select?
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4A5F70]">
              If you are unsure what kind of eye check you need, simply choose “General eye care
              inquiry” on our consultation form. Clinic staff will review your message and help
              arrange the right visit. Note that online descriptions do not diagnose conditions or
              guarantee specific clinical outcomes.
            </p>
            <div className="mt-5">
              <button
                type="button"
                onClick={() => onNavigate('contact', {sectionId: 'consultation-form'})}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-lg border border-[#C9D6E0] bg-white px-5 py-2.5 text-sm font-semibold text-[#0B2538] transition-colors hover:bg-[#F6F9FB]"
              >
                Ask a question or request a consultation
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
