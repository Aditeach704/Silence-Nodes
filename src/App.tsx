import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { LocationsView } from './components/LocationsView';
import { Navbar } from './components/Navbar';
import { ServiceConfigurator } from './components/ServiceConfigurator';
import { SupportView } from './components/SupportView';
import { TermsView } from './components/TermsView';
import { PageId } from './data/silencenodes';

const VALID_PAGES: PageId[] = [
  'home',
  'games',
  'vps',
  'web',
  'bot',
  'ai',
  'domains',
  'development',
  'locations',
  'support',
  'terms',
];

function getInitialPageFromHash(): PageId {
  const hash = window.location.hash.replace('#', '').toLowerCase() as PageId;
  if (hash === ('minecraft' as unknown as PageId) || hash === ('game' as unknown as PageId)) {
    return 'games';
  }
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(getInitialPageFromHash);
  const [selectedLocationId, setSelectedLocationId] = useState<string | undefined>(undefined);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getInitialPageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageId, locationId?: string) => {
    if (locationId) {
      setSelectedLocationId(locationId);
    }
    setActivePage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <HomeView onNavigate={handleNavigate} />;
      case 'locations':
        return <LocationsView onSelectLocationForDeploy={handleNavigate} />;
      case 'support':
        return <SupportView onNavigate={handleNavigate} />;
      case 'terms':
        return <TermsView onNavigate={handleNavigate} />;
      case 'games':
      case 'vps':
      case 'web':
      case 'bot':
      case 'ai':
      case 'domains':
      case 'development':
        return (
          <ServiceConfigurator
            serviceId={activePage}
            initialLocationId={selectedLocationId}
            onNavigate={handleNavigate}
          />
        );
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
        <Navbar activePage={activePage} onNavigate={handleNavigate} />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={handleNavigate} />
      </div>
    </MotionConfig>
  );
}
