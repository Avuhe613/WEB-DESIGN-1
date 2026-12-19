import {Mail, MapPin, Phone} from 'lucide-react';
import {CLINIC_INFO, SERVICES, type PageRoute} from '../data/clinicContent';
import {BrandMark} from './BrandMark';

interface FooterProps {
  onNavigate: (page: PageRoute, options?: {sectionId?: string; serviceId?: string}) => void;
}

export function Footer({onNavigate}: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0B2538] text-[#DCE7EF]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Clinic Brand & Mission */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-flex items-center gap-2.5 font-display text-xl font-semibold tracking-tight text-white"
            >
              <BrandMark inverted className="h-7 w-7 shrink-0" />
              <span>{CLINIC_INFO.name}</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#C0D1DD]">
              {CLINIC_INFO.tagline}
            </p>
            <div className="mt-6">
              <button
                type="button"
                onClick={() => onNavigate('contact', {sectionId: 'consultation-form'})}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-lg bg-[#0E6B8A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1482A6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7CC4DD]"
              >
                Book a Consultation
              </button>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-sm font-semibold text-white">Explore</h3>
            <ul className="mt-4 space-y-3 text-sm text-[#C0D1DD]">
              <li>
                <a
                  href="#home"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home');
                  }}
                  className="transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('about');
                  }}
                  className="transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('services');
                  }}
                  className="transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('contact');
                  }}
                  className="transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-sm font-semibold text-white">Eye Care Services</h3>
            <ul className="mt-4 space-y-3 text-sm text-[#C0D1DD]">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href={`#services`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('services', {sectionId: service.id});
                    }}
                    className="transition-colors hover:text-white hover:underline underline-offset-4"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-sm font-semibold text-white">Contact</h3>
            <ul className="mt-4 space-y-3.5 text-sm text-[#C0D1DD]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#7CC4DD]" aria-hidden="true" />
                <span>{CLINIC_INFO.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#7CC4DD]" aria-hidden="true" />
                {CLINIC_INFO.phoneHref ? (
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="transition-colors hover:text-white hover:underline underline-offset-4"
                  >
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                ) : (
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('contact');
                    }}
                    className="transition-colors hover:text-white hover:underline underline-offset-4"
                  >
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                )}
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#7CC4DD]" aria-hidden="true" />
                {CLINIC_INFO.emailHref ? (
                  <a
                    href={CLINIC_INFO.emailHref}
                    className="transition-colors hover:text-white hover:underline underline-offset-4"
                  >
                    {CLINIC_INFO.emailDisplay}
                  </a>
                ) : (
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('contact');
                    }}
                    className="transition-colors hover:text-white hover:underline underline-offset-4"
                  >
                    {CLINIC_INFO.emailDisplay}
                  </a>
                )}
              </li>
            </ul>

            <div className="mt-6">
              <p className="text-xs font-semibold text-white">Social Channels</p>
              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#C0D1DD]">
                {CLINIC_INFO.socialLinks.map((social, index) => (
                  <span key={social.platform} className="inline-flex items-center gap-3">
                    {social.isPlaceholder ? (
                      <a
                        href="#contact"
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate('contact');
                        }}
                        className="transition-colors hover:text-white hover:underline underline-offset-4"
                        title={`Placeholder for ${social.platform} link`}
                      >
                        {social.platform}
                      </a>
                    ) : (
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-white hover:underline underline-offset-4"
                      >
                        {social.platform}
                      </a>
                    )}
                    {index < CLINIC_INFO.socialLinks.length - 1 && (
                      <span aria-hidden="true" className="text-[#4E6E85]">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
              <p className="mt-1.5 text-xs text-[#9BB3C4]">
                Replace placeholder links in clinic settings before publishing.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-[#1D3E57] pt-8">
          <p className="text-xs leading-relaxed text-[#B6CAD8]">
            {CLINIC_INFO.emergencyNote}
          </p>
          <div className="mt-5 flex flex-col justify-between gap-3 text-xs text-[#9BB3C4] sm:flex-row sm:items-center">
            <p>
              © {year} {CLINIC_INFO.name}. All rights reserved.
            </p>
            <p>Eye-care information on this site is general guidance and does not replace an in-person clinical exam.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
