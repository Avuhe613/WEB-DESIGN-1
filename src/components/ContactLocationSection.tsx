import {Clock, Mail, MapPin, Phone} from 'lucide-react';
import {CLINIC_INFO} from '../data/clinicContent';

interface ContactLocationSectionProps {
  compact?: boolean;
  onRequestConsultation?: () => void;
}

export function ContactLocationSection({
  compact = false,
  onRequestConsultation,
}: ContactLocationSectionProps) {
  return (
    <section
      id="location"
      aria-labelledby="contact-location-heading"
      className={compact ? '' : 'border-t border-[#DAE4EC] bg-[#F6F9FB] py-16 lg:py-24'}
    >
      <div className={compact ? '' : 'mx-auto max-w-6xl px-4 sm:px-6 lg:px-8'}>
        {!compact && (
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="text-sm font-medium text-[#0E6B8A]">Visit or Reach Us</p>
              <h2
                id="contact-location-heading"
                className="mt-2 font-display text-3xl font-medium tracking-tight text-[#0B2538] sm:text-4xl"
              >
                Contact details and clinic location
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#4A5F70]">
                Bracketed items below are placeholders ready to be replaced with Noble Eye Clinic’s
                confirmed address, phone number, email, and hours.
              </p>
            </div>
            {onRequestConsultation && (
              <button
                type="button"
                onClick={onRequestConsultation}
                className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center self-start whitespace-nowrap rounded-lg bg-[#0E6B8A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0A5670] md:self-auto"
              >
                Book a Consultation
              </button>
            )}
          </div>
        )}

        <div className={`grid gap-8 ${compact ? 'grid-cols-1' : 'lg:grid-cols-12 lg:items-stretch'}`}>
          {/* Contact Details Column */}
          <div
            className={`rounded-xl border border-[#DAE4EC] bg-white p-6 sm:p-8 ${
              compact ? '' : 'lg:col-span-6'
            }`}
          >
            <div className="space-y-6 divide-y divide-[#EEF3F7]">
              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F0F7FA] text-[#0E6B8A]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-sans text-sm font-semibold text-[#0B2538]">Clinic Address</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#4A5F70]">{CLINIC_INFO.address}</p>
                  <p className="mt-0.5 text-xs text-[#647888]">{CLINIC_INFO.landmark}</p>
                </div>
              </div>

              {/* Phone & WhatsApp */}
              <div className="flex items-start gap-4 pt-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F0F7FA] text-[#0E6B8A]">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-sans text-sm font-semibold text-[#0B2538]">Phone & WhatsApp</h3>
                  <div className="flex flex-col gap-1 text-sm">
                    {CLINIC_INFO.phoneHref ? (
                      <a
                        href={CLINIC_INFO.phoneHref}
                        className="font-medium text-[#0E6B8A] underline-offset-4 hover:underline"
                      >
                        Call: {CLINIC_INFO.phoneDisplay}
                      </a>
                    ) : (
                      <p className="text-[#4A5F70]">
                        Phone: <span className="font-medium text-[#0B2538]">{CLINIC_INFO.phoneDisplay}</span>
                        <span className="block text-xs text-[#647888]">
                          Tap-to-call link activates once the clinic phone number is added.
                        </span>
                      </p>
                    )}

                    {CLINIC_INFO.whatsappHref ? (
                      <a
                        href={CLINIC_INFO.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[#0E6B8A] underline-offset-4 hover:underline"
                      >
                        WhatsApp: {CLINIC_INFO.whatsappDisplay}
                      </a>
                    ) : (
                      <p className="text-[#4A5F70]">
                        WhatsApp: <span className="font-medium text-[#0B2538]">{CLINIC_INFO.whatsappDisplay}</span>
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4 pt-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F0F7FA] text-[#0E6B8A]">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-sans text-sm font-semibold text-[#0B2538]">Email</h3>
                  {CLINIC_INFO.emailHref ? (
                    <a
                      href={CLINIC_INFO.emailHref}
                      className="mt-1 inline-block text-sm font-medium text-[#0E6B8A] underline-offset-4 hover:underline"
                    >
                      {CLINIC_INFO.emailDisplay}
                    </a>
                  ) : (
                    <div className="mt-1">
                      <p className="text-sm font-medium text-[#0B2538]">{CLINIC_INFO.emailDisplay}</p>
                      <p className="mt-0.5 text-xs text-[#647888]">
                        Tap-to-email link activates once the clinic email address is added.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Opening Hours */}
              <div className="flex items-start gap-4 pt-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F0F7FA] text-[#0E6B8A]">
                  <Clock className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="w-full">
                  <h3 className="font-sans text-sm font-semibold text-[#0B2538]">Opening Hours</h3>
                  <dl className="mt-2 space-y-2 text-sm">
                    {CLINIC_INFO.openingHours.map((entry) => (
                      <div
                        key={entry.day}
                        className="flex flex-col justify-between gap-0.5 sm:flex-row sm:gap-4"
                      >
                        <dt className="font-medium text-[#0B2538]">{entry.day}</dt>
                        <dd className="text-[#4A5F70] tabular-nums">{entry.hours}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </div>

          {/* Tasteful Map Placeholder Column */}
          <div
            className={`relative flex min-h-[280px] flex-col justify-between overflow-hidden rounded-xl border border-[#DAE4EC] bg-[#EEF4F8] p-6 sm:p-8 ${
              compact ? '' : 'lg:col-span-6 lg:h-full'
            }`}
            role="region"
            aria-label="Clinic location map placeholder"
          >
            {/* Subtle abstract cartographic grid SVG */}
            <svg
              viewBox="0 0 600 420"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
            >
              <defs>
                <pattern id="mapGrid" width="48" height="48" patternUnits="userSpaceOnUse">
                  <path
                    d="M 48 0 L 0 0 0 48"
                    fill="none"
                    stroke="#CFDCE6"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect width="600" height="420" fill="url(#mapGrid)" />
              <path
                d="M-20 120 Q 150 90, 290 170 T 620 130"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="14"
              />
              <path
                d="M120 -20 L 210 210 L 180 440"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="10"
              />
              <path
                d="M390 -20 Q 360 180, 440 440"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="12"
              />
              <circle cx="300" cy="195" r="46" fill="#0E6B8A" fillOpacity="0.1" />
              <circle cx="300" cy="195" r="24" fill="#0E6B8A" fillOpacity="0.16" />
              <circle cx="300" cy="195" r="8" fill="#0E6B8A" />
              <circle cx="300" cy="195" r="3" fill="#FFFFFF" />
            </svg>

            <div className="relative z-10 self-start rounded-lg border border-[#DAE4EC] bg-white/95 px-3.5 py-2 text-xs font-medium text-[#0B2538]">
              Location Map · Placeholder
            </div>

            <div className="relative z-10 mt-auto rounded-lg border border-[#DAE4EC] bg-white/95 p-5">
              <p className="font-display text-lg font-medium text-[#0B2538]">
                {CLINIC_INFO.mapPlaceholderTitle}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4A5F70]">
                {CLINIC_INFO.mapPlaceholderDescription}
              </p>
              <p className="mt-3 text-xs text-[#647888]">
                Address to display: {CLINIC_INFO.address}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
