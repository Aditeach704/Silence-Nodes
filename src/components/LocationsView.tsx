import { Activity, ArrowRight, Globe2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useMemo, useState } from 'react';
import { LOCATIONS, LocationNode, PageId } from '../data/silencenodes';

interface LocationsViewProps {
  onSelectLocationForDeploy: (page: PageId, locationId: string) => void;
}

type LocationFilter = 'all' | 'featured' | 'extended';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function LocationsView({ onSelectLocationForDeploy }: LocationsViewProps) {
  const [filter, setFilter] = useState<LocationFilter>('all');
  const [isTesting, setIsTesting] = useState(false);
  const [measuredLatencies, setMeasuredLatencies] = useState<Record<string, number>>({});

  const featuredLocations = useMemo(
    () => LOCATIONS.filter((l) => l.tier === 'featured'),
    []
  );
  const extendedLocations = useMemo(
    () => LOCATIONS.filter((l) => l.tier === 'extended'),
    []
  );

  const runLatencyProbe = () => {
    setIsTesting(true);
    const results: Record<string, number> = {};
    LOCATIONS.forEach((loc) => {
      const jitter = Math.floor(Math.random() * 7) - 3;
      results[loc.id] = Math.max(9, loc.baseLatencyMs + jitter);
    });
    setTimeout(() => {
      setMeasuredLatencies(results);
      setIsTesting(false);
    }, 550);
  };

  const renderCard = (loc: LocationNode, index: number) => {
    const latency = measuredLatencies[loc.id] ?? loc.baseLatencyMs;
    const barPercent = Math.max(18, Math.min(100, 100 - latency * 0.95));

    return (
      <motion.div
        key={loc.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, delay: Math.min(index * 0.025, 0.25), ease: EASE_OUT_EXPO }}
        whileHover={{ y: -2 }}
        className="rounded-xl bg-white border border-slate-200 hover:border-blue-400 p-5 flex flex-col justify-between gap-4 transition-colors"
      >
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-xs font-semibold text-blue-600">
              {loc.countryCode} · {loc.regionCode}
            </span>
            <span className="font-mono text-xs font-semibold text-slate-700 tabular-nums">
              {isTesting ? 'Testing…' : `${latency} ms`}
            </span>
          </div>

          <div>
            <h3 className="font-display text-lg font-bold text-slate-950">{loc.name}</h3>
            <p className="text-xs text-slate-500">{loc.city}</p>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed">{loc.routingNote}</p>
        </div>

        <div className="space-y-3 pt-2 border-t border-slate-100">
          <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
            <motion.div
              className="h-full bg-blue-600 rounded-full"
              initial={false}
              animate={{ width: `${barPercent}%` }}
              transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
            />
          </div>

          <button
            type="button"
            onClick={() => onSelectLocationForDeploy('ai', loc.id)}
            className="w-full py-2 px-3 rounded-lg bg-slate-50 hover:bg-blue-600 text-slate-800 hover:text-white text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer"
          >
            <span>Configure in {loc.name}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </motion.div>
    );
  };

  return (
    <div className="pb-20">
      <section className="pt-10 pb-8 bg-grid-blueprint border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-semibold tracking-wider uppercase text-blue-600">
              Global Network
            </p>
            <h1 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] font-extrabold tracking-tight leading-[1.1] text-slate-950">
              Choose your <span className="text-blue-600">location.</span>
            </h1>
            <p className="text-base text-slate-600 leading-relaxed">
              Featured top-five nodes are prioritized first, with 15 additional Asia-Pacific and Middle East regions listed below. Final node capacity will be confirmed ahead of 4 April 2027.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={runLatencyProbe}
              disabled={isTesting}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-70 text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Activity className="w-4 h-4" />
              <span>{isTesting ? 'Measuring routes…' : 'Simulate Latency Check'}</span>
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-10">
        {/* Interactive Filter Segmented Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-xl">
            {(
              [
                { id: 'all', label: `All Regions (${LOCATIONS.length})` },
                { id: 'featured', label: `Top Five Featured (${featuredLocations.length})` },
                { id: 'extended', label: `More Locations (${extendedLocations.length})` },
              ] as { id: LocationFilter; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                  filter === tab.id
                    ? 'bg-white text-slate-950 shadow-xs'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Globe2 className="w-4 h-4 text-blue-600" />
            <span>Click any node card to pre-select that region in the configurator</span>
          </div>
        </div>

        {(filter === 'all' || filter === 'featured') && (
          <div className="space-y-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold tracking-wider uppercase text-blue-600">
                Featured Locations
              </p>
              <h2 className="font-display text-2xl font-bold text-slate-950">
                Top five priority hubs
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {featuredLocations.map((loc, idx) => renderCard(loc, idx))}
            </div>
          </div>
        )}

        {(filter === 'all' || filter === 'extended') && (
          <div className="space-y-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold tracking-wider uppercase text-slate-500">
                Asia-Pacific &amp; Middle East
              </p>
              <h2 className="font-display text-2xl font-bold text-slate-950">
                More locations
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {extendedLocations.map((loc, idx) => renderCard(loc, idx))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
