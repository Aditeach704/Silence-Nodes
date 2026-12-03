import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Cpu,
  Globe2,
  HardDrive,
  Search,
  Server,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import {
  DOMAIN_TLDS,
  formatUsd,
  inrToUsd,
  LOCATIONS,
  PageId,
  ProcessorId,
  PROCESSORS,
  ServiceConfig,
  SERVICES,
} from '../data/silencenodes';
import {
  AnimatedPrice,
  ServiceBackdrop,
  SpotlightCard,
} from './MotionPrimitives';

interface ServiceConfiguratorProps {
  serviceId: ServiceConfig['id'];
  initialLocationId?: string;
  onNavigate: (page: PageId) => void;
}

const SERVICE_TABS: { id: ServiceConfig['id']; label: string }[] = [
  { id: 'ai', label: 'AI Server' },
  { id: 'vps', label: 'VPS' },
  { id: 'domains', label: 'Domains' },
  { id: 'bot', label: 'Bot Hosting' },
  { id: 'web', label: 'Web' },
  { id: 'games', label: 'Games' },
  { id: 'development', label: 'Development' },
];

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ServiceConfigurator({
  serviceId,
  initialLocationId,
  onNavigate,
}: ServiceConfiguratorProps) {
  const service = SERVICES[serviceId];

  const [selectedCpuId, setSelectedCpuId] = useState<ProcessorId>(
    service.allowedProcessors[0]
  );
  const [selectedLocationId, setSelectedLocationId] = useState(
    initialLocationId || 'sg'
  );
  const [selectedSoftware, setSelectedSoftware] = useState(
    service.softwareOptions[0]
  );
  const [selectedRam, setSelectedRam] = useState<number>(
    service.ramOptions.includes(8) ? 8 : service.ramOptions[0]
  );

  // Domain checker state
  const [domainQuery, setDomainQuery] = useState('');
  const [domainResult, setDomainResult] = useState<{
    domain: string;
    available: boolean;
    priceUsd: string;
  } | null>(null);

  // Spec copy & modal state
  const [copiedSpec, setCopiedSpec] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [reserveEmail, setReserveEmail] = useState('');
  const [reserveNotes, setReserveNotes] = useState('');
  const [reserveError, setReserveError] = useState('');
  const [reserveSubmitted, setReserveSubmitted] = useState(false);

  useEffect(() => {
    setSelectedCpuId(service.allowedProcessors[0]);
    setSelectedSoftware(service.softwareOptions[0]);
    setSelectedRam(
      service.ramOptions.includes(8) ? 8 : service.ramOptions[0]
    );
    setDomainResult(null);
  }, [service]);

  useEffect(() => {
    if (initialLocationId) {
      setSelectedLocationId(initialLocationId);
    }
  }, [initialLocationId]);

  const availableProcessors = PROCESSORS.filter((p) =>
    service.allowedProcessors.includes(p.id)
  );
  const activeCpu =
    availableProcessors.find((p) => p.id === selectedCpuId) ??
    availableProcessors[0];
  const activeLocation =
    LOCATIONS.find((l) => l.id === selectedLocationId) ?? LOCATIONS[1];

  const unitPriceInr = service.processorPriceInr[activeCpu.id] ?? 100;
  const estimatedInr =
    serviceId === 'domains' || serviceId === 'development'
      ? unitPriceInr * selectedRam
      : unitPriceInr * selectedRam;
  const estimatedUsd = inrToUsd(estimatedInr);

  const handleDomainCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = domainQuery
      .trim()
      .toLowerCase()
      .replace(/^https?:\/\//, '')
      .split('/')[0];
    if (!cleaned) return;
    const normalized = cleaned.includes('.') ? cleaned : `${cleaned}.ai`;
    const matchedTld = DOMAIN_TLDS.find((t) => normalized.endsWith(t.tld));
    const priceUsd = matchedTld ? matchedTld.registerUsd : '$12.99';
    const isReservedExample =
      normalized.startsWith('silencenodes.') || normalized === 'example.com';
    setDomainResult({
      domain: normalized,
      available: !isReservedExample,
      priceUsd,
    });
  };

  const handleCopySpec = async () => {
    const summary = [
      `SilenceNodes Pre-Launch Config`,
      `Service: ${service.title}`,
      `Processor: ${activeCpu.name}`,
      serviceId === 'domains' ? `DNS: ${selectedSoftware}` : `RAM: ${selectedRam} GB`,
      `Region: ${activeLocation.name} (${activeLocation.regionCode})`,
      `Stack: ${selectedSoftware}`,
      `Provisional Estimate: ${formatUsd(estimatedUsd)} (₹${estimatedInr})`,
    ].join(' | ');
    try {
      await navigator.clipboard.writeText(summary);
    } catch {
      // Fallback ignored in restricted clipboard contexts
    }
    setCopiedSpec(true);
    setTimeout(() => setCopiedSpec(false), 1800);
  };

  const handleReserveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(reserveEmail.trim())) {
      setReserveError('Please enter a valid email address.');
      return;
    }
    setReserveError('');
    setReserveSubmitted(true);
  };

  return (
    <div className="relative min-h-screen pb-24">
      {/* Dynamic Chosen Service Picture Background */}
      <ServiceBackdrop
        imageKey={service.id}
        imageSrc={service.backgroundImage}
        imageAlt={service.backgroundAlt}
      />

      {/* Foreground Content over Service Backdrop */}
      <div className="relative z-10">
        {/* Top Service Switcher & Hero */}
        <section className="pt-8 sm:pt-10 pb-8 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
            {/* Service Switcher Pills (Interactive Tabs) */}
            <div
              className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-slate-900/75 backdrop-blur-md border border-white/15"
              role="tablist"
              aria-label="SilenceNodes service configurators"
            >
              {SERVICE_TABS.map((tab) => {
                const active = tab.id === serviceId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => onNavigate(tab.id)}
                    className={`relative px-4 py-2 text-sm font-medium rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'text-white'
                        : 'text-slate-300 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="service-tab-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                        className="absolute inset-0 bg-blue-600 rounded-xl shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.32, ease: EASE_OUT_EXPO }}
                className="space-y-3 max-w-2xl"
              >
                <p className="text-xs font-semibold tracking-wider uppercase text-blue-300">
                  {service.kicker}
                </p>
                <h1 className="font-display text-[clamp(2.1rem,3.8vw,3.3rem)] font-extrabold tracking-tight leading-[1.08] text-white">
                  {service.headlinePrefix}{' '}
                  <span className="text-blue-400">{service.headlineEmphasis}</span>
                </h1>
                <p className="text-base text-slate-200 leading-relaxed">
                  {service.description}
                </p>
              </motion.div>

              <motion.div
                key={`${service.id}-price`}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                className="rounded-2xl bg-slate-900/80 backdrop-blur-md border border-white/15 px-6 py-4 shrink-0 space-y-1 text-white"
              >
                <div className="text-xs text-slate-300">Catalogue baseline</div>
                <div className="font-display text-2xl font-bold text-white tabular-nums">
                  {service.startingPriceUsd}
                </div>
                <div className="text-xs text-blue-300">{service.billingNote}</div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Main Configurator Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-9">
          {service.outOfStock && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8 rounded-2xl bg-amber-950/80 backdrop-blur-md border border-amber-400/35 p-4 sm:p-5 flex items-start gap-3 text-amber-100"
            >
              <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <p className="text-sm font-semibold text-white">
                  VPS stock is currently marked Out of Stock in the pre-launch catalogue
                </p>
                <p className="text-xs text-amber-200/90">
                  Configure your desired processor and RAM below to join the priority launch waitlist for 4 April 2027.
                </p>
              </div>
            </motion.div>
          )}

          {/* Domain Availability Explorer */}
          {serviceId === 'domains' && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
              className="mb-9 rounded-2xl bg-white/95 backdrop-blur-md border border-white/30 p-6 sm:p-8 shadow-xl space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h2 className="font-display text-xl font-bold text-slate-950">
                    Instant domain search &amp; TLD catalogue
                  </h2>
                  <p className="text-sm text-slate-600">
                    Search .ai, .io, .dev, .com, .gg, and regional extensions with Anycast DNS.
                  </p>
                </div>
                <span className="font-mono text-xs text-blue-700 font-semibold">
                  WHOIS Privacy Included
                </span>
              </div>

              <form onSubmit={handleDomainCheck} className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={domainQuery}
                    onChange={(e) => setDomainQuery(e.target.value)}
                    placeholder="Enter a domain name (e.g. inference.ai or cloud.dev)"
                    className="w-full h-11 pl-10 pr-4 rounded-xl border border-slate-300 bg-slate-50 text-sm text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="h-11 px-6 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
                >
                  Check domain
                </button>
              </form>

              <AnimatePresence mode="wait">
                {domainResult && (
                  <motion.div
                    key={domainResult.domain}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className={`rounded-xl p-4 border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      domainResult.available
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                        : 'bg-slate-100 border-slate-200 text-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      {domainResult.available ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                      ) : (
                        <AlertCircle className="w-5 h-5 text-slate-500 shrink-0" />
                      )}
                      <div>
                        <span className="font-mono font-semibold">{domainResult.domain}</span>{' '}
                        <span className="text-sm">
                          {domainResult.available
                            ? 'is available in provisional catalogue'
                            : 'is reserved'}
                        </span>
                      </div>
                    </div>
                    {domainResult.available && (
                      <span className="font-mono text-sm font-bold tabular-nums">
                        {domainResult.priceUsd} / year*
                      </span>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 pt-1">
                {DOMAIN_TLDS.map((item) => (
                  <motion.button
                    key={item.tld}
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setDomainQuery(`myproject${item.tld}`)}
                    className="text-left rounded-xl border border-slate-200 hover:border-blue-500 p-3.5 transition-colors cursor-pointer bg-slate-50/70 hover:bg-white"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display font-bold text-base text-blue-700">
                        {item.tld}
                      </span>
                      <span className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
                        {item.registerUsd}
                      </span>
                    </div>
                    <div className="text-xs text-slate-500 mt-1">{item.category}</div>
                    <div className="text-[11px] text-slate-400 font-mono tabular-nums mt-0.5">
                      Renews {item.renewUsd}/yr
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 8 Columns: Direct Processor Selection & Resource Controls */}
            <div className="lg:col-span-8 space-y-7">
              {/* Step 1: Processor Selection Directly (No Standard / Premium labels) */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                className="rounded-2xl bg-white/95 backdrop-blur-md border border-white/30 p-6 sm:p-7 shadow-xl space-y-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="font-mono text-xs font-semibold text-blue-600">
                      01. Processor Hardware
                    </span>
                    <h2 className="font-display text-lg font-bold text-slate-950">
                      Select your processor
                    </h2>
                  </div>
                  <span className="text-xs text-slate-500">
                    Direct CPU selection · {availableProcessors.length} processors
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {availableProcessors.map((cpu) => {
                    const isSelected = cpu.id === activeCpu.id;
                    const priceInr = service.processorPriceInr[cpu.id] ?? 100;
                    return (
                      <SpotlightCard
                        key={cpu.id}
                        asButton
                        onClick={() => setSelectedCpuId(cpu.id)}
                        className={`text-left rounded-xl p-4 sm:p-5 border transition-all duration-150 cursor-pointer flex flex-col justify-between gap-4 ${
                          isSelected
                            ? 'border-blue-600 bg-blue-50/70 ring-2 ring-blue-600/20'
                            : 'border-slate-200 bg-white hover:border-blue-300'
                        }`}
                      >
                        <div className="relative z-10 space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <Cpu
                                className={`w-4 h-4 ${
                                  isSelected ? 'text-blue-600' : 'text-slate-400'
                                }`}
                              />
                              <span className="font-mono text-[11px] font-semibold text-slate-500">
                                {cpu.architecture}
                              </span>
                            </div>
                            {isSelected && (
                              <motion.span
                                initial={{ scale: 0.6, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0"
                              >
                                <Check className="w-3 h-3" />
                              </motion.span>
                            )}
                          </div>

                          <div>
                            <h3 className="font-display text-lg font-bold text-slate-950">
                              {cpu.name}
                            </h3>
                            <p className="text-xs text-slate-600 mt-0.5">{cpu.clockSpec}</p>
                          </div>

                          {/* Animated Clock Performance Bar */}
                          <div className="space-y-1 pt-1">
                            <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${cpu.clockScore}%` }}
                                transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
                                className={`h-full rounded-full ${
                                  isSelected ? 'bg-blue-600' : 'bg-slate-400'
                                }`}
                              />
                            </div>
                          </div>
                        </div>

                        <div className="relative z-10 pt-3 border-t border-slate-200/80 flex items-end justify-between gap-2">
                          <div className="space-y-0.5 text-[11px] text-slate-500">
                            <div>{cpu.vcpuLabel}</div>
                            <div>{cpu.bestFor}</div>
                          </div>
                          <div className="font-mono text-sm font-bold text-blue-700 tabular-nums shrink-0">
                            {formatUsd(inrToUsd(priceInr))}
                            <span className="text-[11px] font-normal text-slate-500">
                              {serviceId === 'domains' || serviceId === 'development'
                                ? ' base*'
                                : '/GB*'}
                            </span>
                          </div>
                        </div>
                      </SpotlightCard>
                    );
                  })}
                </div>
              </motion.div>

              {/* Step 2: RAM / Scale Selector */}
              {serviceId !== 'domains' && (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.34, delay: 0.05, ease: EASE_OUT_EXPO }}
                  className="rounded-2xl bg-white/95 backdrop-blur-md border border-white/30 p-6 sm:p-7 shadow-xl space-y-5"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <span className="font-mono text-xs font-semibold text-blue-600">
                        02. {serviceId === 'development' ? 'Scope Scale' : 'Memory Allocation'}
                      </span>
                      <h2 className="font-display text-lg font-bold text-slate-950">
                        {serviceId === 'development'
                          ? 'Select project scale'
                          : 'Allocate RAM (up to 32 GB)'}
                      </h2>
                    </div>
                    <div className="font-mono text-lg font-bold text-blue-700 tabular-nums">
                      {serviceId === 'development'
                        ? `Scale ${selectedRam}x`
                        : `${selectedRam} GB RAM`}
                    </div>
                  </div>

                  {serviceId !== 'development' && (
                    <div className="space-y-2">
                      <div className="h-3 w-full rounded-full bg-slate-100 overflow-hidden p-0.5">
                        <motion.div
                          className="h-full bg-gradient-to-r from-blue-600 to-blue-400 rounded-full"
                          initial={false}
                          animate={{ width: `${(selectedRam / 32) * 100}%` }}
                          transition={{ type: 'spring', stiffness: 280, damping: 28 }}
                        />
                      </div>
                      <div className="flex justify-between text-[11px] font-mono text-slate-400 tabular-nums">
                        <span>1 GB</span>
                        <span>8 GB</span>
                        <span>16 GB</span>
                        <span>24 GB</span>
                        <span>32 GB Max</span>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-2.5">
                    {service.ramOptions.map((ram) => {
                      const active = ram === selectedRam;
                      return (
                        <motion.button
                          key={ram}
                          type="button"
                          whileTap={{ scale: 0.96 }}
                          onClick={() => setSelectedRam(ram)}
                          className={`relative min-h-10 px-4 py-2 rounded-xl font-mono text-sm font-semibold tabular-nums border transition-colors cursor-pointer ${
                            active
                              ? 'text-white border-blue-600'
                              : 'bg-white text-slate-700 border-slate-200 hover:border-blue-400'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="ram-active-pill"
                              transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                              className="absolute inset-0 bg-blue-600 rounded-[10px] shadow-xs"
                            />
                          )}
                          <span className="relative z-10">
                            {serviceId === 'development' ? `Scale ${ram}x` : `${ram} GB`}
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* Step 3: Region & Runtime */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.36, delay: 0.1, ease: EASE_OUT_EXPO }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                <div className="rounded-2xl bg-white/95 backdrop-blur-md border border-white/30 p-6 shadow-xl space-y-4">
                  <div>
                    <span className="font-mono text-xs font-semibold text-blue-600">
                      03. Region
                    </span>
                    <h2 className="font-display text-lg font-bold text-slate-950">
                      Deploy location
                    </h2>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {LOCATIONS.slice(0, 4).map((loc) => {
                      const active = loc.id === activeLocation.id;
                      return (
                        <button
                          key={loc.id}
                          type="button"
                          onClick={() => setSelectedLocationId(loc.id)}
                          className={`px-3 py-2.5 rounded-xl border text-left text-xs transition-all cursor-pointer ${
                            active
                              ? 'border-blue-600 bg-blue-50 text-blue-900 font-semibold shadow-2xs'
                              : 'border-slate-200 hover:border-slate-300 text-slate-700'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span>{loc.name}</span>
                            <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                              {loc.countryCode}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <label className="block space-y-1.5">
                    <span className="text-xs font-medium text-slate-600">
                      All 20 global regions
                    </span>
                    <select
                      value={activeLocation.id}
                      onChange={(e) => setSelectedLocationId(e.target.value)}
                      className="w-full h-11 px-3 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                    >
                      {LOCATIONS.map((loc) => (
                        <option key={loc.id} value={loc.id}>
                          {loc.name} — {loc.city} ({loc.regionCode})
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <div className="rounded-2xl bg-white/95 backdrop-blur-md border border-white/30 p-6 shadow-xl space-y-4">
                  <div>
                    <span className="font-mono text-xs font-semibold text-blue-600">
                      04. Environment
                    </span>
                    <h2 className="font-display text-lg font-bold text-slate-950">
                      {service.softwareLabel}
                    </h2>
                  </div>

                  <div className="space-y-2">
                    {service.softwareOptions.map((opt) => {
                      const active = opt === selectedSoftware;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setSelectedSoftware(opt)}
                          className={`w-full px-3.5 py-2.5 rounded-xl border text-left text-sm flex items-center justify-between transition-all cursor-pointer ${
                            active
                              ? 'border-blue-600 bg-blue-50/70 text-blue-950 font-semibold'
                              : 'border-slate-200 hover:border-slate-300 text-slate-700'
                          }`}
                        >
                          <span className="truncate">{opt}</span>
                          {active && <Check className="w-4 h-4 text-blue-600 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>

              <p className="text-xs text-slate-300 leading-relaxed">{service.footnote}</p>
            </div>

            {/* Right 4 Columns: Live Animated Summary Card */}
            <div className="lg:col-span-4 lg:sticky lg:top-24">
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.38, delay: 0.08, ease: EASE_OUT_EXPO }}
                className="rounded-2xl bg-slate-950/90 backdrop-blur-xl text-white p-6 sm:p-7 border border-white/15 shadow-2xl space-y-6"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="text-xs font-medium text-blue-400">Live Summary</p>
                    <h3 className="font-display text-lg font-bold text-white">
                      {service.title}
                    </h3>
                  </div>
                  <Server className="w-5 h-5 text-blue-400" />
                </div>

                <dl className="space-y-3.5 text-sm">
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-slate-400">Processor</dt>
                    <dd className="font-semibold text-blue-300 text-right">
                      {activeCpu.name}
                    </dd>
                  </div>
                  {serviceId !== 'domains' && (
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-slate-400">
                        {serviceId === 'development' ? 'Scale' : 'Memory'}
                      </dt>
                      <dd className="font-mono font-semibold text-white tabular-nums">
                        {serviceId === 'development' ? `${selectedRam}x` : `${selectedRam} GB RAM`}
                      </dd>
                    </div>
                  )}
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-slate-400">Location</dt>
                    <dd className="font-medium text-slate-100 text-right flex items-center gap-1.5">
                      <Globe2 className="w-3.5 h-3.5 text-blue-400" />
                      <span>{activeLocation.name}</span>
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-slate-400">Stack</dt>
                    <dd className="font-medium text-slate-100 text-right truncate max-w-[180px]">
                      {selectedSoftware}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-slate-400">Storage</dt>
                    <dd className="text-xs text-slate-300 text-right flex items-center gap-1">
                      <HardDrive className="w-3.5 h-3.5 text-slate-400" />
                      <span>{activeCpu.storageLabel}</span>
                    </dd>
                  </div>
                </dl>

                {/* Live Animated Price Counter */}
                <div className="pt-5 border-t border-white/10 space-y-1">
                  <div className="text-xs text-slate-400">Provisional Estimate</div>
                  <div className="flex items-baseline justify-between gap-3">
                    <AnimatedPrice
                      value={estimatedUsd}
                      className="font-display text-3xl font-extrabold text-white tabular-nums"
                    />
                    <span className="font-mono text-xs text-slate-400 tabular-nums">
                      ≈ ₹{estimatedInr} INR*
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 pt-1">
                    Converted at ₹85 = $1. No live payment gateway connected in prototype.
                  </p>
                </div>

                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setReserveSubmitted(false);
                      setReserveError('');
                      setModalOpen(true);
                    }}
                    className="w-full py-3 px-5 rounded-xl bg-blue-600 hover:bg-blue-500 active:scale-[0.99] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <span>
                      {service.outOfStock
                        ? 'Join VPS Launch Waitlist'
                        : 'Save Pre-Launch Configuration'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={handleCopySpec}
                    className="w-full py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/15 border border-white/10 text-xs font-semibold text-slate-200 flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    {copiedSpec ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Configuration Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Configuration Spec</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </div>

      {/* Pre-Launch Configuration Reservation Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-2xl bg-white border border-slate-200 p-6 sm:p-7 shadow-2xl space-y-5"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-blue-600">
                    Launch · 4 April 2027
                  </p>
                  <h3 className="font-display text-xl font-bold text-slate-950">
                    {reserveSubmitted ? 'Configuration saved' : 'Pre-launch inquiry'}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="w-9 h-9 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 hover:text-slate-900 cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {reserveSubmitted ? (
                <div className="space-y-4">
                  <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div className="text-sm text-emerald-950 space-y-1">
                      <p className="font-semibold">Pre-launch summary recorded</p>
                      <p className="text-xs text-emerald-800">
                        {service.title} ({activeCpu.name},{' '}
                        {serviceId === 'domains' ? 'DNS' : `${selectedRam} GB`},{' '}
                        {activeLocation.name}) has been prepared for{' '}
                        <span className="font-medium">{reserveEmail}</span>.
                      </p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500">
                    Note: This is a static front-end prototype. No real payment or provisioning occurs until launch.
                  </p>
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="w-full py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleReserveSubmit} className="space-y-4">
                  <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-xs text-slate-700 space-y-1">
                    <div className="font-semibold text-slate-900">
                      {service.title} · {activeCpu.name}
                    </div>
                    <div>
                      {activeLocation.name} · {selectedSoftware} ·{' '}
                      <span className="font-mono font-semibold text-blue-700">
                        {formatUsd(estimatedUsd)}*
                      </span>
                    </div>
                  </div>

                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold text-slate-700">
                      Contact Email
                    </span>
                    <input
                      type="email"
                      required
                      value={reserveEmail}
                      onChange={(e) => setReserveEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full h-11 px-3.5 rounded-xl border border-slate-300 text-sm focus:border-blue-600 focus:outline-none"
                    />
                  </label>

                  <label className="block space-y-1.5">
                    <span className="text-xs font-semibold text-slate-700">
                      Workload Notes (Optional)
                    </span>
                    <textarea
                      rows={2}
                      value={reserveNotes}
                      onChange={(e) => setReserveNotes(e.target.value)}
                      placeholder="Model sizes, container count, or custom specs..."
                      className="w-full p-3 rounded-xl border border-slate-300 text-sm focus:border-blue-600 focus:outline-none resize-none"
                    />
                  </label>

                  {reserveError && (
                    <p className="text-xs text-red-600 font-medium">{reserveError}</p>
                  )}

                  <div className="flex items-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setModalOpen(false)}
                      className="flex-1 py-2.5 rounded-xl border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 cursor-pointer"
                    >
                      Confirm Summary
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
