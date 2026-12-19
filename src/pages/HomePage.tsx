import {useState} from 'react';
import {ArrowRight, ShieldCheck} from 'lucide-react';
import {
  CLINIC_INFO,
  EYE_HEALTH_ARTICLES,
  SAMPLE_TESTIMONIALS,
  SERVICES,
  TRUST_POINTS,
  type EyeHealthArticle,
  type PageRoute,
} from '../data/clinicContent';
import {ArticleModal} from '../components/ArticleModal';
import {ClinicImage} from '../components/ClinicImage';
import {ContactLocationSection} from '../components/ContactLocationSection';

interface HomePageProps {
  onNavigate: (page: PageRoute, options?: {sectionId?: string; serviceId?: string}) => void;
}

export function HomePage({onNavigate}: HomePageProps) {
  const [activeArticle, setActiveArticle] = useState<EyeHealthArticle | null>(null);

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-24 lg:pt-14">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-sm font-medium text-[#0E6B8A]">
                Patient-focused eye care · {CLINIC_INFO.countryContext}
              </p>

              <h1 className="mt-4 font-display text-[clamp(2.25rem,4vw,3.5rem)] font-medium leading-[1.12] tracking-tight text-[#0B2538]">
                Clear, reassuring eye care for you and your family.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4A5F70] sm:text-lg">
                At {CLINIC_INFO.name}, every visit begins with careful listening, thorough eye
                checks, and plain-language guidance so you can look after your vision with
                confidence.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => onNavigate('contact', {sectionId: 'consultation-form'})}
                  className="inline-flex min-h-[48px] cursor-pointer items-center justify-center whitespace-nowrap rounded-lg bg-[#0E6B8A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0A5670] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E6B8A]"
                >
                  Book a Consultation
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex min-h-[48px] cursor-pointer items-center justify-center whitespace-nowrap rounded-lg border border-[#C9D6E0] bg-white px-6 py-3 text-sm font-semibold text-[#0B2538] transition-colors hover:bg-[#F6F9FB]"
                >
                  Contact Us
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ClinicImage
                src="/src/assets/images/hero_eye_clinic_1797717048105.jpg"
                alt="An attentive Nigerian optometrist warmly speaking with an adult patient inside a bright modern consultation room at Noble Eye Clinic."
                aspectClassName="aspect-[16/10] lg:aspect-auto lg:h-full min-h-[300px]"
                className="h-full rounded-xl"
                priority
              />
            </div>
          </div>

          {/* Quiet horizontal quick-info strip beneath hero */}
          <div className="mt-10 grid gap-6 border-t border-[#DAE4EC] pt-8 sm:grid-cols-3">
            <div>
              <p className="text-xs font-medium text-[#647888]">Services</p>
              <p className="mt-1 text-sm font-medium text-[#0B2538]">
                Routine exams, vision testing, children’s checks, and eyewear
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-[#647888]">Appointments</p>
              <p className="mt-1 text-sm font-medium text-[#0B2538]">
                Request your preferred date online — staff confirm directly
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-[#647888]">Direct Contact</p>
              <p className="mt-1 text-sm font-medium text-[#0B2538]">
                {CLINIC_INFO.phoneDisplay}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Brief Clinic Introduction */}
      <section className="border-t border-[#DAE4EC] bg-[#F6F9FB] py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#0E6B8A]">About the Clinic</p>
              <h2 className="mt-2 font-display text-3xl font-medium leading-tight tracking-tight text-[#0B2538] sm:text-4xl">
                Thoughtful care designed around comfort and clarity
              </h2>
            </div>

            <div className="lg:col-span-7">
              <p className="text-base leading-relaxed text-[#354A5A]">
                Visiting an eye clinic should never feel rushed or confusing. {CLINIC_INFO.name}{' '}
                focuses on welcoming care for adults, older patients, and children alike—taking time
                to walk through each assessment and answer your questions clearly before you leave.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#647888]">
                Clinic-specific background details, founding story, and clinician profiles can be
                updated directly on the About page once supplied.
              </p>
              <div className="mt-6">
                <a
                  href="#about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('about');
                  }}
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#0E6B8A] underline-offset-4 transition-colors hover:text-[#0A5670] hover:underline"
                >
                  <span>Read more about Noble Eye Clinic</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Services Overview (Asymmetric editorial grid for all 5 starter services) */}
      <section aria-labelledby="home-services-heading" className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#0E6B8A]">Our Services</p>
              <h2
                id="home-services-heading"
                className="mt-2 font-display text-3xl font-medium tracking-tight text-[#0B2538] sm:text-4xl"
              >
                Practical eye care services for everyday vision needs
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#4A5F70]">
                Explore our starter service list below. Each item can be edited, reordered, or
                removed to match Noble Eye Clinic’s confirmed offerings.
              </p>
            </div>

            <a
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('services');
              }}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 self-start text-sm font-semibold text-[#0E6B8A] underline-offset-4 transition-colors hover:text-[#0A5670] hover:underline md:self-auto"
            >
              <span>View all services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* First row: 2 featured photo services */}
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {SERVICES.slice(0, 2).map((service) => (
              <article
                key={service.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-[#DAE4EC] bg-white transition-colors hover:border-[#B6C8D6]"
              >
                <ClinicImage
                  src={service.imageSrc}
                  alt={service.imageAlt || service.title}
                  aspectClassName="aspect-[16/10]"
                  fallbackLabel={service.title}
                  imgClassName="transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p className="text-xs font-medium text-[#9C7128] tabular-nums">
                    {service.number}. Service
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-medium text-[#0B2538]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#4A5F70]">
                    {service.shortDescription}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-[#EEF3F7] pt-4">
                    <button
                      type="button"
                      onClick={() => onNavigate('services', {sectionId: service.id})}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#0B2538] underline-offset-4 hover:text-[#0E6B8A] hover:underline"
                    >
                      <span>Learn more</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate('contact', {
                          sectionId: 'consultation-form',
                          serviceId: service.id,
                        })
                      }
                      className="cursor-pointer text-sm font-medium text-[#0E6B8A] underline-offset-4 hover:underline"
                    >
                      Request this service
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Second row: Remaining 3 services */}
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {SERVICES.slice(2).map((service) => (
              <article
                key={service.id}
                className="flex flex-col rounded-xl border border-[#DAE4EC] bg-white p-6 transition-colors hover:border-[#B6C8D6]"
              >
                {service.imageSrc ? (
                  <ClinicImage
                    src={service.imageSrc}
                    alt={service.imageAlt || service.title}
                    aspectClassName="aspect-[16/10]"
                    className="mb-5 rounded-lg"
                    fallbackLabel={service.title}
                  />
                ) : (
                  <div className="mb-5 flex aspect-[16/10] flex-col justify-between rounded-lg bg-[#0B2538] p-5 text-white">
                    <ShieldCheck className="h-6 w-6 text-[#7CC4DD]" aria-hidden="true" />
                    <p className="text-sm font-medium leading-snug text-[#DCE7EF]">
                      Attentive screening, monitoring, and coordinated specialist referrals
                    </p>
                  </div>
                )}

                <p className="text-xs font-medium text-[#9C7128] tabular-nums">
                  {service.number}. Service
                </p>
                <h3 className="mt-2 font-display text-xl font-medium text-[#0B2538]">
                  {service.title}
                </h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#4A5F70]">
                  {service.shortDescription}
                </p>
                <div className="mt-5 border-t border-[#EEF3F7] pt-4">
                  <button
                    type="button"
                    onClick={() => onNavigate('services', {sectionId: service.id})}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#0E6B8A] underline-offset-4 hover:text-[#0A5670] hover:underline"
                  >
                    <span>Service overview</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Noble Eye Clinic */}
      <section className="border-t border-[#DAE4EC] bg-[#0B2538] py-16 text-white lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#7CC4DD]">Why Choose Noble Eye Clinic</p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-white sm:text-4xl">
              An eye-care experience built on calm communication
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#C0D1DD]">
              These editable points reflect our patient-first philosophy. Clinic-specific
              credentials, registrations, or milestones can be added once verified.
            </p>
          </div>

          <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_POINTS.map((point) => (
              <div key={point.number} className="border-t border-[#274B66] pt-6">
                <p className="text-xs font-medium text-[#D9B36B] tabular-nums">{point.number}</p>
                <h3 className="mt-2 font-display text-xl font-medium text-white">{point.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#C0D1DD]">{point.description}</p>
                {point.isPlaceholderNote && (
                  <p className="mt-3 text-xs text-[#9BB3C4]">{point.isPlaceholderNote}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Sample Patient Testimonials */}
      <section aria-labelledby="testimonials-heading" className="bg-[#F6F9FB] py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#0E6B8A]">Patient Perspectives</p>
            <h2
              id="testimonials-heading"
              className="mt-2 font-display text-3xl font-medium tracking-tight text-[#0B2538] sm:text-4xl"
            >
              Sample feedback section
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4A5F70]">
              <strong className="font-semibold text-[#9C7128]">Placeholder content:</strong> The
              cards below show how patient feedback will appear. They are clearly marked samples and
              should be replaced with genuine, consented reviews before publishing.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {SAMPLE_TESTIMONIALS.map((item) => (
              <figure
                key={item.id}
                className="flex flex-col rounded-xl border border-[#DAE4EC] bg-white p-6"
              >
                <blockquote className="flex-1 text-sm leading-relaxed text-[#354A5A]">
                  {item.quote}
                </blockquote>
                <figcaption className="mt-6 border-t border-[#EEF3F7] pt-4">
                  <p className="text-sm font-semibold text-[#0B2538]">{item.author}</p>
                  <p className="mt-0.5 text-xs text-[#647888]">{item.visitContext}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Eye-Health Tips & Articles */}
      <section aria-labelledby="articles-heading" className="border-t border-[#DAE4EC] bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#0E6B8A]">Eye-Health Tips</p>
            <h2
              id="articles-heading"
              className="mt-2 font-display text-3xl font-medium tracking-tight text-[#0B2538] sm:text-4xl"
            >
              Practical guidance for everyday eye comfort
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4A5F70]">
              Editable sample articles written for everyday life in Nigeria. Select any article to
              read the full note.
            </p>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {EYE_HEALTH_ARTICLES.map((article) => (
              <article
                key={article.id}
                className="flex flex-col border-t border-[#DAE4EC] pt-6"
              >
                <p className="text-xs font-medium text-[#4A5F70]">
                  <span className="text-[#0E6B8A]">{article.category}</span>
                  <span aria-hidden="true" className="mx-2 text-[#B6C5D1]">
                    ·
                  </span>
                  <span>{article.readTime}</span>
                  <span aria-hidden="true" className="mx-2 text-[#B6C5D1]">
                    ·
                  </span>
                  <span className="text-[#9C7128]">Sample</span>
                </p>

                <h3 className="mt-3 font-display text-xl font-medium leading-snug text-[#0B2538]">
                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="cursor-pointer text-left transition-colors hover:text-[#0E6B8A]"
                  >
                    {article.title}
                  </button>
                </h3>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#4A5F70]">
                  {article.excerpt}
                </p>

                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => setActiveArticle(article)}
                    className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#0E6B8A] underline-offset-4 hover:text-[#0A5670] hover:underline"
                  >
                    <span>Read tip</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Contact & Location */}
      <ContactLocationSection
        onRequestConsultation={() =>
          onNavigate('contact', {sectionId: 'consultation-form'})
        }
      />

      {/* Article Reader Modal */}
      <ArticleModal
        article={activeArticle}
        onClose={() => setActiveArticle(null)}
        onBookConsultation={() =>
          onNavigate('contact', {sectionId: 'consultation-form'})
        }
      />
    </div>
  );
}
