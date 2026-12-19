import {CLINIC_ABOUT, CLINIC_INFO, TEAM_PROFILES, type PageRoute} from '../data/clinicContent';
import {ClinicImage} from '../components/ClinicImage';

interface AboutPageProps {
  onNavigate: (page: PageRoute, options?: {sectionId?: string; serviceId?: string}) => void;
}

export function AboutPage({onNavigate}: AboutPageProps) {
  return (
    <div>
      {/* Page Intro */}
      <section className="bg-white pb-14 pt-12 lg:pb-20 lg:pt-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#0E6B8A]">About {CLINIC_INFO.name}</p>
            <h1 className="mt-3 font-display text-[clamp(2.1rem,3.6vw,3.15rem)] font-medium leading-[1.15] tracking-tight text-[#0B2538]">
              Dedicated to calm, understandable eye care
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#4A5F70] sm:text-lg">
              Learn about our patient-first philosophy, care approach, and the placeholders ready to
              be completed with Noble Eye Clinic’s confirmed story and team details.
            </p>
          </div>

          <div className="mt-10">
            <ClinicImage
              src="/src/assets/images/about_clinic_reception_1797717049738.jpg"
              alt="Calm sunlit reception and waiting lounge with minimalist deep navy chairs, light oak detailing, and green indoor plants."
              aspectClassName="aspect-[16/9] max-h-[480px]"
              className="w-full rounded-xl"
              priority
            />
          </div>
        </div>
      </section>

      {/* Clinic Story & Mission */}
      <section className="border-t border-[#DAE4EC] bg-[#F6F9FB] py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-[#0E6B8A]">Our Story</p>
              <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#0B2538]">
                A welcoming space for every visit
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-[#354A5A]">
                {CLINIC_ABOUT.storyParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-10 rounded-xl border border-[#DAE4EC] bg-white p-6 sm:p-7">
                <p className="text-xs font-medium text-[#9C7128]">Mission Statement</p>
                <p className="mt-2 font-display text-xl font-medium leading-relaxed text-[#0B2538]">
                  {CLINIC_ABOUT.mission}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl border border-[#DAE4EC] bg-white p-6 sm:p-7">
                <h2 className="font-display text-2xl font-medium text-[#0B2538]">
                  Clinic Facts to Confirm
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#4A5F70]">
                  We have left clinic-specific history and credentials blank so nothing is invented.
                  Update these details in <code className="font-mono text-xs">clinicContent.ts</code>.
                </p>

                <dl className="mt-6 divide-y divide-[#EEF3F7] text-sm">
                  {CLINIC_ABOUT.factsPlaceholder.map((fact) => (
                    <div key={fact.label} className="py-3.5">
                      <dt className="text-xs font-medium text-[#647888]">{fact.label}</dt>
                      <dd className="mt-1 font-medium text-[#0B2538]">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Care Approach */}
      <section className="border-t border-[#DAE4EC] bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#0E6B8A]">Care Approach</p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#0B2538] sm:text-4xl">
              How we approach every consultation
            </h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {CLINIC_ABOUT.careApproach.map((step) => (
              <div key={step.number} className="border-t border-[#DAE4EC] pt-6">
                <p className="text-xs font-medium text-[#9C7128] tabular-nums">{step.number}</p>
                <h3 className="mt-2 font-display text-2xl font-medium text-[#0B2538]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4A5F70]">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Profiles (Clearly marked placeholders) */}
      <section className="border-t border-[#DAE4EC] bg-[#F6F9FB] py-16 lg:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#0E6B8A]">Our Team</p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#0B2538] sm:text-4xl">
              Clinician and patient-care profiles
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4A5F70]">
              <strong className="font-semibold text-[#9C7128]">Placeholder profiles:</strong> Replace
              these entries with the real names, portraits, roles, and verified qualifications of
              the Noble Eye Clinic team.
            </p>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {TEAM_PROFILES.map((member) => (
              <article
                key={member.id}
                className="flex flex-col rounded-xl border border-[#DAE4EC] bg-white p-6"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#DAE4EC] bg-[#F0F7FA] font-display text-lg font-medium text-[#0B2538]">
                  {member.initials}
                </div>
                <p className="mt-5 text-xs font-medium text-[#9C7128]">Placeholder profile</p>
                <h3 className="mt-1 font-display text-xl font-medium text-[#0B2538]">
                  {member.name}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-[#0E6B8A]">{member.role}</p>
                <p className="mt-2 text-xs text-[#647888]">{member.credentialsPlaceholder}</p>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-[#4A5F70]">{member.bio}</p>
              </article>
            ))}
          </div>

          {/* Closing CTA */}
          <div className="mt-16 flex flex-col justify-between gap-6 rounded-xl bg-[#0B2538] p-8 text-white sm:p-10 md:flex-row md:items-center">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl font-medium text-white sm:text-3xl">
                Ready to plan your visit?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#C0D1DD]">
                Submit a consultation request online and our team will reach out to confirm a
                suitable appointment time.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact', {sectionId: 'consultation-form'})}
              className="inline-flex min-h-[48px] shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-lg bg-[#0E6B8A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1482A6]"
            >
              Book a Consultation
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
