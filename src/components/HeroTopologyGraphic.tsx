import { Cpu, Globe2, Layers, Server } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { LOCATIONS, PROCESSORS } from '../data/silencenodes';

export function HeroTopologyGraphic() {
  const [activeNodeIndex, setActiveNodeIndex] = useState(0);
  const featuredNodes = LOCATIONS.slice(0, 4);
  const activeNode = featuredNodes[activeNodeIndex];

  return (
    <div className="relative h-full min-h-[380px] rounded-2xl bg-slate-950 text-white p-6 sm:p-7 overflow-hidden border border-slate-800 flex flex-col justify-between">
      {/* Subtle architectural blueprint mesh */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(rgba(96, 165, 250, 0.35) 1px, transparent 1px)',
          backgroundSize: '22px 22px',
        }}
      />

      {/* Soft cobalt ambient glow */}
      <div
        className="absolute -top-24 -right-24 w-72 h-72 rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(37,99,235,0.34) 0%, rgba(15,23,42,0) 70%)',
        }}
      />

      {/* Header bar inside schematic */}
      <div className="relative z-10 flex items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
        <div className="flex items-center gap-2.5">
          <Server className="w-4 h-4 text-blue-400" />
          <span className="font-display text-sm font-semibold tracking-tight text-slate-100">
            SilenceNodes Fabric
          </span>
        </div>
        <span className="font-mono text-xs text-blue-300 tabular-nums">
          20 Regional PoPs · Up to 32 GB
        </span>
      </div>

      {/* Interactive animated SVG topology schematic */}
      <div className="relative z-10 my-5 flex-1 flex items-center justify-center">
        <svg
          viewBox="0 0 420 210"
          className="w-full max-w-md h-auto overflow-visible"
          role="img"
          aria-label="SilenceNodes global compute topology diagram"
        >
          <defs>
            <linearGradient id="sn-link-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1d4ed8" stopOpacity="0.25" />
              <stop offset="50%" stopColor="#60a5fa" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.25" />
            </linearGradient>
          </defs>

          {/* Connecting fiber arcs from center core (210, 105) to 4 regional hubs */}
          {[
            { x: 64, y: 42 },
            { x: 356, y: 42 },
            { x: 64, y: 168 },
            { x: 356, y: 168 },
          ].map((target, idx) => {
            const isSelected = idx === activeNodeIndex;
            const pathD = `M 210 105 Q ${(210 + target.x) / 2} ${idx < 2 ? 46 : 164} ${target.x} ${target.y}`;
            return (
              <g key={idx}>
                <path
                  d={pathD}
                  fill="none"
                  stroke={isSelected ? '#60a5fa' : '#1e293b'}
                  strokeWidth={isSelected ? '2' : '1.5'}
                  className="transition-colors duration-300"
                />
                {isSelected && (
                  <motion.circle
                    r="3.5"
                    fill="#93c5fd"
                    initial={{ offsetDistance: '0%', opacity: 0 }}
                    animate={{ offsetDistance: ['0%', '100%'], opacity: [0, 1, 1, 0] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ offsetPath: `path("${pathD}")` }}
                  />
                )}
              </g>
            );
          })}

          {/* Expanding concentric wave around central core */}
          <circle
            cx="210"
            cy="105"
            r="34"
            fill="none"
            stroke="#3b82f6"
            strokeWidth="1"
            className="animate-ring-expand origin-[210px_105px]"
          />

          {/* Central compute hub */}
          <g className="animate-float-gentle">
            <rect
              x="166"
              y="73"
              width="88"
              height="64"
              rx="14"
              fill="#0f172a"
              stroke="#3b82f6"
              strokeWidth="1.5"
            />
            <text
              x="210"
              y="101"
              textAnchor="middle"
              fill="#f8fafc"
              fontSize="12"
              fontWeight="700"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              SN CORE
            </text>
            <text
              x="210"
              y="118"
              textAnchor="middle"
              fill="#93c5fd"
              fontSize="9.5"
              fontFamily="JetBrains Mono, monospace"
            >
              3 CPU Tiers
            </text>
          </g>

          {/* 4 Interactive Regional Edge Nodes */}
          {featuredNodes.map((node, idx) => {
            const coords = [
              { x: 64, y: 42 },
              { x: 356, y: 42 },
              { x: 64, y: 168 },
              { x: 356, y: 168 },
            ][idx];
            const isSelected = idx === activeNodeIndex;
            return (
              <g
                key={node.id}
                className="cursor-pointer"
                onClick={() => setActiveNodeIndex(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveNodeIndex(idx);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Inspect ${node.name} edge node`}
              >
                <rect
                  x={coords.x - 48}
                  y={coords.y - 22}
                  width="96"
                  height="44"
                  rx="10"
                  fill={isSelected ? '#1d4ed8' : '#1e293b'}
                  stroke={isSelected ? '#93c5fd' : '#334155'}
                  strokeWidth="1.25"
                  className="transition-colors duration-200"
                />
                <text
                  x={coords.x}
                  y={coords.y - 2}
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  {node.name}
                </text>
                <text
                  x={coords.x}
                  y={coords.y + 13}
                  textAnchor="middle"
                  fill={isSelected ? '#dbeafe' : '#94a3b8'}
                  fontSize="9"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.regionCode}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Bottom architectural spec strip */}
      <div className="relative z-10 grid grid-cols-3 gap-3 pt-4 border-t border-slate-800/80 text-xs">
        <div className="space-y-0.5">
          <div className="flex items-center gap-1.5 text-slate-400">
            <Globe2 className="w-3.5 h-3.5 text-blue-400" />
            <span>Selected PoP</span>
          </div>
          <div className="font-medium text-slate-100 truncate">{activeNode.city}</div>
        </div>
        <div className="space-y-0.5">
          <div className="flex items-center gap-1.5 text-slate-400">
            <Cpu className="w-3.5 h-3.5 text-blue-400" />
            <span>Architectures</span>
          </div>
          <div className="font-medium text-slate-100 truncate">
            {PROCESSORS.length} CPU Families
          </div>
        </div>
        <div className="space-y-0.5">
          <div className="flex items-center gap-1.5 text-slate-400">
            <Layers className="w-3.5 h-3.5 text-blue-400" />
            <span>Memory Ceiling</span>
          </div>
          <div className="font-mono font-medium text-blue-300 tabular-nums">32 GB RAM</div>
        </div>
      </div>
    </div>
  );
}
