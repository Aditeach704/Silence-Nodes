import {
  ArrowRight,
  Bot,
  Code2,
  Cpu,
  Gamepad2,
  Globe,
  Link2,
  Server,
  Sparkles,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import {
  LOCATIONS,
  PageId,
  PROCESSORS,
  ServiceConfig,
  SERVICES,
} from '../data/silencenodes';
import { HeroTopologyGraphic } from './HeroTopologyGraphic';
import { SpotlightCard } from './MotionPrimitives';

interface HomeViewProps {
  onNavigate: (page: PageId, locationId?: string) => void;
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
const HERO_SERVICES: ServiceConfig['id'][] = ['ai', 'vps', 'domains', 'bot'];

export function HomeView({ onNavigate }: HomeViewProps) {
  const [heroServiceId, setHeroServiceId] = useState<ServiceConfig['id']>('ai');
  const activeHeroService = SERVICES[heroServiceId];
  const featuredLocations = LOCATIONS.filter((loc) => loc.tier === 'featured');

  return (
    <div className="space-y-20 pb-20">
      {/* 1. Hero Proposition Split with Live Service Picture Backdrop */}
      <section className="relative pt-10 sm:pt-14 pb-12 overflow-hidden bg-slate-950 text-white border-b border-slate-800">
        {/* Live Crossfading Service Picture Backdrop */}
        <AnimatePresence mode="sync">
          <motion.img
            key={activeHeroService.id}
            src={activeHeroService.backgroundImage}
            alt={activeHeroService.backgroundAlt}
            referrerPolicy="no-referrer"
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 0.42, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          />
        </AnimatePresence>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(120deg, rgba(2, 6, 23, 0.92) 0%, rgba(2, 6, 23, 0.72) 55%, rgba(15, 23, 42, 0.85) 100%)',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
              className="lg:col-span-7 flex flex-col justify-center py-2 space-y-6"
            >
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-blue-400">
                <span>Powering Your Digital World</span>
                <span className="text-slate-600" aria-hidden="true">·</span>
                <span className="text-slate-300">Launch 4 April 2027</span>
              </div>

              <h1 className="font-display text-[clamp(2.25rem,4vw,3.75rem)] font-extrabold tracking-tight leading-[1.08] text-white max-w-2xl">
                AI Compute, VPS, Domains &amp; Bots.{' '}
                <span className="text-blue-400">Built on SilenceNodes.</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                High-density AI servers, root KVM VPS nodes, global domains, and always-on bot infrastructure — configured directly by processor architecture up to 32 GB RAM.
              </p>

              {/* Interactive Backdrop Switcher for Core Focus Services */}
              <div className="space-y-2">
                <div className="text-xs font-medium text-slate-400">
                  Preview core focus backdrop:
                </div>
                <div className="inline-flex flex-wrap gap-1.5 p-1 rounded-xl bg-white/10 backdrop-blur-md border border-white/15">
                  {HERO_SERVICES.map((sid) => {
                    const s = SERVICES[sid];
                    const active = sid === heroServiceId;
                    return (
                      <button
                        key={sid}
                        type="button"
                        onMouseEnter={() => setHeroServiceId(sid)}
                        onClick={() => setHeroServiceId(sid)}
                        className={`relative px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                          active ? 'text-white' : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="hero-preview-pill"
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            className="absolute inset-0 bg-blue-600 rounded-lg"
                          />
                        )}
                        <span className="relative z-10">{s.shortLabel}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate(heroServiceId)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-500 active:scale-[0.98] transition-all duration-150 shadow-sm cursor-pointer whitespace-nowrap"
                >
                  <span>Configure {activeHeroService.shortLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('domains')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-semibold hover:bg-white/15 active:scale-[0.98] transition-all duration-150 cursor-pointer whitespace-nowrap"
                >
                  <span>Search domains</span>
                </button>
              </div>

              {/* Unboxed metadata specs (Zero-Pill Discipline) */}
              <div className="pt-4 border-t border-white/15 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-slate-300">
                <span>EPYC 7 · EPYC 9 · Ryzen 7 · Xeon</span>
                <span className="text-slate-600" aria-hidden="true">·</span>
                <span>20 global locations</span>
                <span className="text-slate-600" aria-hidden="true">·</span>
                <span className="font-mono tabular-nums font-medium text-blue-300">
                  Up to 32 GB RAM
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE_OUT_EXPO }}
              className="lg:col-span-5"
            >
              <HeroTopologyGraphic />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Flagship Focus Bento Grid: AI, VPS, Domains, Bots first */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold tracking-wider uppercase text-blue-600">
              Core Infrastructure
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
              Flagship compute, domains &amp; bots
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Pick any service to enter its dedicated visual backdrop and processor-direct configurator.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('development')}
            className="text-sm font-semibold text-blue-600 hover:text-blue-800 inline-flex items-center gap-1.5 cursor-pointer self-start md:self-auto"
          >
            <span>Need custom engineering?</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Marquee Card 1: AI Server Hosting (col-span-2) */}
          <SpotlightCard
            asButton
            onClick={() => onNavigate('ai')}
            className="lg:col-span-2 group text-left rounded-2xl bg-slate-950 text-white p-7 sm:p-8 border border-slate-800 flex flex-col justify-between min-h-[250px] cursor-pointer"
          >
            <img
              src={SERVICES.ai.backgroundImage}
              alt={SERVICES.ai.backgroundAlt}
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover opacity-35 group-hover:scale-105 transition-transform duration-500 pointer-events-none"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/75 to-slate-950/50 pointer-events-none" />

            <div className="relative z-10 flex items-start justify-between gap-4">
              <div className="space-y-2 max-w-lg">
                <span className="text-xs font-medium text-blue-400">
                  Flagship · AI Infrastructure
                </span>
                <h3 className="font-display text-2xl font-bold tracking-tight text-white">
                  AI Server Hosting
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed">
                  High-bandwidth memory nodes tuned for Ollama, vLLM inference servers, PyTorch, ComfyUI, and autonomous agent backends up to 32 GB RAM.
                </p>
              </div>
              <span className="w-11 h-11 rounded-xl bg-blue-600/25 border border-blue-400/35 flex items-center justify-center text-blue-300 shrink-0">
                <Sparkles className="w-5 h-5" />
              </span>
            </div>

            <div className="relative z-10 pt-8 flex items-center justify-between border-t border-white/15 mt-6">
              <div className="flex items-center gap-3 text-xs text-slate-200 font-mono tabular-nums">
                <span>From $2.94*</span>
                <span className="text-slate-500" aria-hidden="true">·</span>
                <span>EPYC 9 Turin / Xeon / Ryzen 7</span>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-400 group-hover:translate-x-1 transition-transform">
                Configure AI <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </SpotlightCard>

          {/* Card 2: VPS Hosting */}
          <SpotlightCard
            asButton
            onClick={() => onNavigate('vps')}
            className="group text-left rounded-2xl bg-slate-950 text-white p-7 border border-slate-800 flex flex-col justify-between min-h-[250px] cursor-pointer"
          >
            <img
              src={SERVICES.vps.backgroundImage}
              alt={SERVICES.vps.backgroundAlt}
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover opacity-35 group-hover:scale-105 transition-transform duration-500 pointer-events-none"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/75 to-slate-950/50 pointer-events-none" />

            <div className="relative z-10 space-y-2">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-medium text-blue-400">Flagship · Virtual Servers</span>
                <Server className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="font-display text-xl font-bold tracking-tight text-white">
                VPS Hosting
              </h3>
              <p className="text-sm text-slate-200 leading-relaxed">
                Root KVM virtualization across EPYC 9 Turin, Ryzen 7 7700X, EPYC 7, and Xeon Platinum hardware.
              </p>
            </div>
            <div className="relative z-10 pt-6 border-t border-white/15 flex items-center justify-between mt-6">
              <span className="text-xs font-semibold text-amber-300">
                Out of Stock · Waitlist
              </span>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-blue-400 group-hover:translate-x-1 transition-transform">
                View VPS <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </SpotlightCard>

          {/* Card 3: Bot Hosting */}
          <SpotlightCard
            asButton
            onClick={() => onNavigate('bot')}
            className="group text-left rounded-2xl bg-slate-950 text-white p-7 border border-slate-800 flex flex-col justify-between min-h-[230px] cursor-pointer"
          >
            <img
              src={SERVICES.bot.backgroundImage}
              alt={SERVICES.bot.backgroundAlt}
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover opacity-35 group-hover:scale-105 transition-transform duration-500 pointer-events-none"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/75 to-slate-950/50 pointer-events-none" />

            <div className="relative z-10 space-y-2">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-medium text-blue-400">Flagship · Always-On</span>
                <Bot className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="font-display text-xl font-bold tracking-tight text-white">
                Bot Hosting
              </h3>
              <p className="text-sm text-slate-200 leading-relaxed">
                Node.js, Python, Rust, and Discord automation bots kept persistently online across 20 regions.
              </p>
            </div>
            <div className="relative z-10 pt-6 border-t border-white/15 flex items-center justify-between mt-6">
              <span className="font-mono text-sm font-semibold text-white tabular-nums">
                From $0.18*
              </span>
              <span className="inline-flex items-center gap-1 text-sm font-semibold text-blue-400 group-hover:translate-x-1 transition-transform">
                Explore bots <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </SpotlightCard>

          {/* Card 4: Domain Registration (col-span-2) */}
          <SpotlightCard
            asButton
            onClick={() => onNavigate('domains')}
            className="lg:col-span-2 group text-left rounded-2xl bg-slate-950 text-white p-7 border border-slate-800 flex flex-col justify-between min-h-[230px] cursor-pointer"
          >
            <img
              src={SERVICES.domains.backgroundImage}
              alt={SERVICES.domains.backgroundAlt}
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-500 pointer-events-none"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/75 to-slate-950/50 pointer-events-none" />

            <div className="relative z-10 flex items-start justify-between gap-4">
              <div className="space-y-2 max-w-xl">
                <span className="text-xs font-medium text-blue-400">
                  Flagship · Domain Registration &amp; DNS
                </span>
                <h3 className="font-display text-2xl font-bold tracking-tight text-white">
                  Domains &amp; Anycast Edge DNS
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed">
                  Register .ai, .io, .dev, .com, .gg, and .in domains with WHOIS privacy and instant edge DNS presets.
                </p>
              </div>
              <Link2 className="w-6 h-6 text-blue-400 shrink-0" />
            </div>

            <div className="relative z-10 pt-6 border-t border-white/15 flex items-center justify-between mt-6">
              <span className="font-mono text-sm font-semibold text-white tabular-nums">
                From $3.49/yr* · 9 TLD Extensions
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-400 group-hover:translate-x-1 transition-transform">
                Search domains <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </SpotlightCard>

          {/* Secondary Row: Web Hosting, Game Hosting, Development */}
          <SpotlightCard
            asButton
            onClick={() => onNavigate('web')}
            className="group text-left rounded-2xl bg-white p-6 border border-slate-200 hover:border-blue-400 flex flex-col justify-between cursor-pointer"
          >
            <div className="relative z-10 space-y-2">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-medium text-slate-500">Web Infrastructure</span>
                <Globe className="w-4 h-4 text-blue-600" />
              </div>
              <h3 className="font-display text-lg font-bold text-slate-950">Web Hosting</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Vite, Next.js, Node.js, and Laravel web containers from $0.59*.
              </p>
            </div>
            <div className="relative z-10 pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-blue-600">
              <span>Explore web</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </SpotlightCard>

          <SpotlightCard
            asButton
            onClick={() => onNavigate('games')}
            className="group text-left rounded-2xl bg-white p-6 border border-slate-200 hover:border-blue-400 flex flex-col justify-between cursor-pointer"
          >
            <div className="relative z-10 space-y-2">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-medium text-slate-500">Processor Direct</span>
                <Gamepad2 className="w-4 h-4 text-blue-600" />
              </div>
              <h3 className="font-display text-lg font-bold text-slate-950">
                Game &amp; Minecraft Servers
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Choose EPYC 7, EPYC 9 Turin, or Ryzen 7 7700X directly up to 32 GB RAM.
              </p>
            </div>
            <div className="relative z-10 pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-blue-600">
              <span>Select processor</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </SpotlightCard>

          <SpotlightCard
            asButton
            onClick={() => onNavigate('development')}
            className="group text-left rounded-2xl bg-white p-6 border border-slate-200 hover:border-blue-400 flex flex-col justify-between cursor-pointer"
          >
            <div className="relative z-10 space-y-2">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-medium text-slate-500">Custom Engineering</span>
                <Code2 className="w-4 h-4 text-blue-600" />
              </div>
              <h3 className="font-display text-lg font-bold text-slate-950">
                Development Services
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                AI automation pipelines, custom bots, and full-stack web builds.
              </p>
            </div>
            <div className="relative z-10 pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-blue-600">
              <span>Request scope</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </SpotlightCard>
        </div>
      </section>

      {/* 3. Direct Processor Architecture Matrix */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-white border border-slate-200 p-7 sm:p-10 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-100 pb-6">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold tracking-wider uppercase text-blue-600">
                Direct Processor Selection
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950">
                Pick the silicon, skip vague tier labels
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md">
              Choose directly between AMD EPYC 7, AMD EPYC 9 Turin, AMD Ryzen 7 7700X, and Intel Xeon Platinum across supported workloads.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESSORS.map((cpu, idx) => (
              <div key={cpu.id} className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-blue-600">
                    0{idx + 1}. {cpu.architecture}
                  </span>
                  <Cpu className="w-4 h-4 text-slate-400" />
                </div>
                <h3 className="font-display text-lg font-bold text-slate-950">{cpu.name}</h3>
                <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${cpu.clockScore}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: idx * 0.08, ease: EASE_OUT_EXPO }}
                    className="h-full bg-blue-600 rounded-full"
                  />
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{cpu.bestFor}</p>
                <p className="text-[11px] font-mono text-slate-500">{cpu.clockSpec}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Global Network Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold tracking-wider uppercase text-blue-600">
              Global Network
            </p>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950">
              Top five featured locations
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('locations')}
            className="text-sm font-semibold text-blue-600 hover:text-blue-800 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <span>Explore all 20 Asia-Pacific &amp; Middle East PoPs</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {featuredLocations.map((loc) => (
            <motion.button
              key={loc.id}
              type="button"
              onClick={() => onNavigate('ai', loc.id)}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.16, ease: EASE_OUT_EXPO }}
              className="text-left rounded-xl bg-white border border-slate-200 hover:border-blue-400 p-4 space-y-2 transition-colors cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-blue-600">
                  {loc.countryCode}
                </span>
                <span className="font-mono text-xs text-slate-500 tabular-nums">
                  ~{loc.baseLatencyMs} ms
                </span>
              </div>
              <div className="font-display font-bold text-slate-950">{loc.name}</div>
              <div className="text-xs text-slate-500 truncate">{loc.city}</div>
            </motion.button>
          ))}
        </div>

        <p className="text-xs text-slate-500 leading-relaxed pt-2">
          *USD figures are provisional conversions of the supplied INR catalogue using ₹85 = $1. Billing periods for per-GB hosting rates have not yet been confirmed. VPS plans are currently marked out of stock in the pre-launch catalogue.
        </p>
      </section>
    </div>
  );
}
