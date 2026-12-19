import {useCallback, useEffect, useState} from 'react';
import {PAGE_METADATA, type PageRoute} from './data/clinicContent';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {AboutPage} from './pages/AboutPage';
import {ContactPage} from './pages/ContactPage';
import {HomePage} from './pages/HomePage';
import {ServicesPage} from './pages/ServicesPage';

function parseRouteFromHash(): PageRoute {
  const raw = window.location.hash.replace(/^#\/?/, '').split('?')[0].toLowerCase();
  if (raw === 'about' || raw === 'services' || raw === 'contact') {
    return raw;
  }
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() => parseRouteFromHash());
  const [preselectedServiceId, setPreselectedServiceId] = useState<string | undefined>(undefined);

  // Sync page <title> and meta description whenever route changes
  useEffect(() => {
    const meta = PAGE_METADATA[currentPage];
    document.title = meta.title;

    let descriptionTag = document.querySelector('meta[name="description"]');
    if (!descriptionTag) {
      descriptionTag = document.createElement('meta');
      descriptionTag.setAttribute('name', 'description');
      document.head.appendChild(descriptionTag);
    }
    descriptionTag.setAttribute('content', meta.description);
  }, [currentPage]);

  // Listen to browser back/forward hash navigation
  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(parseRouteFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = useCallback(
    (page: PageRoute, options?: {sectionId?: string; serviceId?: string}) => {
      setPreselectedServiceId(options?.serviceId);
      setCurrentPage(page);

      const targetHash = `#${page}`;
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }

      if (options?.sectionId) {
        window.setTimeout(() => {
          const el = document.getElementById(options.sectionId!);
          if (el) {
            el.scrollIntoView({behavior: 'smooth', block: 'start'});
          } else {
            window.scrollTo({top: 0, behavior: 'smooth'});
          }
        }, 60);
      } else {
        window.scrollTo({top: 0, behavior: 'smooth'});
      }
    },
    [],
  );

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0B2538]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#0B2538] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Header currentPage={currentPage} onNavigate={handleNavigate} />

      <main id="main-content" className="flex-1">
        {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {currentPage === 'services' && <ServicesPage onNavigate={handleNavigate} />}
        {currentPage === 'contact' && <ContactPage initialServiceId={preselectedServiceId} />}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
