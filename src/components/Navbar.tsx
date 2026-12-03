import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { PageId } from '../data/silencenodes';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

// 5 concise links emphasizing primary focus: AI Server, VPS, Domains, Bots, plus Locations
const TOP_NAV_ITEMS: { id: PageId; label: string; matchPages?: PageId[] }[] = [
  { id: 'ai', label: 'AI Server' },
  { id: 'vps', label: 'VPS' },
  { id: 'domains', label: 'Domains' },
  { id: 'bot', label: 'Bots', matchPages: ['bot', 'web', 'games', 'development'] },
  { id: 'locations', label: 'Locations' },
];

const MOBILE_ALL_PAGES: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'ai', label: 'AI Server Hosting' },
  { id: 'vps', label: 'VPS Hosting' },
  { id: 'domains', label: 'Domains' },
  { id: 'bot', label: 'Bot Hosting' },
  { id: 'web', label: 'Web Hosting' },
  { id: 'games', label: 'Game Hosting' },
  { id: 'development', label: 'Development' },
  { id: 'locations', label: 'Locations' },
  { id: 'support', label: 'Support' },
  { id: 'terms', label: 'Terms' },
];

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page: PageId) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <>
      <div className="relative z-40 bg-slate-950/95 text-slate-200 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-center gap-3 text-xs tracking-wide">
          <span className="font-medium text-blue-400">Official Launch · 4 April 2027</span>
          <span className="text-slate-600" aria-hidden="true">/</span>
          <span className="text-slate-300 hidden sm:inline">
            AI Compute, KVM VPS, Domains &amp; Bots · Up to 32 GB RAM
          </span>
          <span className="text-slate-300 sm:hidden">Up to 32 GB RAM · USD display</span>
        </div>
      </div>

      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 bg-white/92 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 group cursor-pointer"
          >
            <span className="w-8 h-8 rounded-lg bg-blue-600 text-white font-display font-bold text-sm flex items-center justify-center shadow-xs transition-transform duration-200 group-hover:scale-105">
              SN
            </span>
            <span className="font-display text-lg font-bold tracking-tight text-slate-900">
              Silence<span className="text-blue-600">Nodes</span>
            </span>
          </button>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
            {TOP_NAV_ITEMS.map((item) => {
              const isActive =
                activePage === item.id || (item.matchPages ? item.matchPages.includes(activePage) : false);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`relative py-1.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive ? 'text-blue-600' : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-blue-600 rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action (+ mobile menu trigger) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleNav('support')}
              className={`hidden md:inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                activePage === 'support'
                  ? 'bg-slate-900 text-white'
                  : 'bg-blue-600 text-white hover:bg-blue-700 active:scale-[0.98]'
              }`}
            >
              Support
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="md:hidden border-t border-slate-200 bg-white px-4 py-4 shadow-lg"
            >
              <div className="grid grid-cols-2 gap-2">
                {MOBILE_ALL_PAGES.map((page) => (
                  <button
                    key={page.id}
                    type="button"
                    onClick={() => handleNav(page.id)}
                    className={`min-h-11 px-3 py-2 text-left text-sm font-medium rounded-lg transition-colors cursor-pointer ${
                      activePage === page.id
                        ? 'bg-blue-50 text-blue-700 border border-blue-200'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {page.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
