import {useEffect, useState} from 'react';
import {Menu, X} from 'lucide-react';
import {CLINIC_INFO, type PageRoute} from '../data/clinicContent';
import {BrandMark} from './BrandMark';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, options?: {sectionId?: string; serviceId?: string}) => void;
}

const NAV_ITEMS: {route: PageRoute; label: string}[] = [
  {route: 'home', label: 'Home'},
  {route: 'about', label: 'About'},
  {route: 'services', label: 'Services'},
  {route: 'contact', label: 'Contact'},
];

export function Header({currentPage, onNavigate}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentPage]);

  const handleLinkClick = (page: PageRoute, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(page, sectionId ? {sectionId} : undefined);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#DAE4EC] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:h-20 lg:px-8">
        {/* Zone 1: Single-line brand mark & wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap font-display text-lg font-semibold tracking-tight text-[#0B2538] transition-opacity hover:opacity-85 sm:text-xl"
        >
          <BrandMark className="h-7 w-7 shrink-0" />
          <span>{CLINIC_INFO.name}</span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.route;
            return (
              <a
                key={item.route}
                href={`#${item.route}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.route);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? 'text-[#0B2538] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-[#0E6B8A]'
                    : 'text-[#4A5F70] hover:text-[#0B2538]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action button (desktop) + mobile menu toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => handleLinkClick('contact', 'consultation-form')}
            className="hidden shrink-0 cursor-pointer whitespace-nowrap rounded-lg bg-[#0E6B8A] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#0A5670] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0E6B8A] md:inline-flex"
          >
            Book a Consultation
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[#DAE4EC] text-[#0B2538] transition-colors hover:bg-[#F6F9FB] md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[#DAE4EC] bg-white px-4 pb-6 pt-3 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#EEF3F7]">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.route;
              return (
                <a
                  key={item.route}
                  href={`#${item.route}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.route);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[44px] items-center justify-between py-2.5 text-base font-medium ${
                    isActive ? 'text-[#0E6B8A]' : 'text-[#0B2538]'
                  }`}
                >
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="mt-4">
            <button
              type="button"
              onClick={() => handleLinkClick('contact', 'consultation-form')}
              className="flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-lg bg-[#0E6B8A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0A5670]"
            >
              Book a Consultation
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
