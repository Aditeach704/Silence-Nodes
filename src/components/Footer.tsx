import { PageId } from '../data/silencenodes';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="relative z-10 border-t border-slate-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-200/80">
          <div className="md:col-span-4 space-y-3">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2.5 text-left cursor-pointer"
            >
              <span className="w-7 h-7 rounded-md bg-blue-600 text-white font-display font-bold text-xs flex items-center justify-center">
                SN
              </span>
              <span className="font-display text-base font-bold tracking-tight text-slate-900">
                Silence<span className="text-blue-600">Nodes</span>
              </span>
            </button>
            <p className="text-sm text-slate-600 max-w-xs leading-relaxed">
              Powering Your Digital World. AI servers, root KVM VPS, global domains, and always-on bot infrastructure.
            </p>
            <p className="text-xs text-slate-500">
              Launch: 4 April 2027 · Display currency: USD ($)
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold text-slate-900 tracking-wide">Core Services</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <button type="button" onClick={() => onNavigate('ai')} className="hover:text-blue-600 transition-colors cursor-pointer">
                  AI Server Hosting
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('vps')} className="hover:text-blue-600 transition-colors cursor-pointer">
                  VPS Hosting
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('domains')} className="hover:text-blue-600 transition-colors cursor-pointer">
                  Domain Registration
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('bot')} className="hover:text-blue-600 transition-colors cursor-pointer">
                  Bot Hosting
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold text-slate-900 tracking-wide">Additional Platforms</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <button type="button" onClick={() => onNavigate('web')} className="hover:text-blue-600 transition-colors cursor-pointer">
                  Web Hosting
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('games')} className="hover:text-blue-600 transition-colors cursor-pointer">
                  Game Hosting
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('development')} className="hover:text-blue-600 transition-colors cursor-pointer">
                  Development Services
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('locations')} className="hover:text-blue-600 transition-colors cursor-pointer">
                  Global Locations
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold text-slate-900 tracking-wide">Company</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <button type="button" onClick={() => onNavigate('support')} className="hover:text-blue-600 transition-colors cursor-pointer">
                  Support
                </button>
              </li>
              <li>
                <button type="button" onClick={() => onNavigate('terms')} className="hover:text-blue-600 transition-colors cursor-pointer">
                  Terms of Service
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2027 SilenceNodes. Pre-launch interactive catalogue prototype.</p>
          <p>Provisional USD rates converted at ₹85 = $1 · Final specs confirmed before launch.</p>
        </div>
      </div>
    </footer>
  );
}
