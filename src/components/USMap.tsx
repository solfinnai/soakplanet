'use client';

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { getStatesWithCounts } from '@/data/states';

interface USMapProps {
  className?: string;
}

// Approximate center coordinates for all 50 states on a 960x600 grid
const statePositions: Record<string, { x: number; y: number }> = {
  AK: { x: 161, y: 453 },
  HI: { x: 261, y: 515 },
  WA: { x: 130, y: 65 },
  OR: { x: 108, y: 125 },
  CA: { x: 88, y: 255 },
  NV: { x: 140, y: 215 },
  ID: { x: 185, y: 125 },
  MT: { x: 260, y: 75 },
  WY: { x: 275, y: 155 },
  UT: { x: 195, y: 235 },
  CO: { x: 310, y: 255 },
  AZ: { x: 185, y: 330 },
  NM: { x: 275, y: 335 },
  ND: { x: 380, y: 80 },
  SD: { x: 385, y: 140 },
  NE: { x: 410, y: 195 },
  KS: { x: 430, y: 260 },
  OK: { x: 440, y: 315 },
  TX: { x: 400, y: 400 },
  MN: { x: 470, y: 95 },
  IA: { x: 490, y: 185 },
  MO: { x: 520, y: 265 },
  AR: { x: 520, y: 330 },
  LA: { x: 520, y: 405 },
  WI: { x: 530, y: 110 },
  IL: { x: 560, y: 220 },
  MS: { x: 570, y: 370 },
  MI: { x: 600, y: 130 },
  IN: { x: 600, y: 220 },
  KY: { x: 640, y: 265 },
  TN: { x: 630, y: 305 },
  AL: { x: 620, y: 370 },
  OH: { x: 650, y: 195 },
  GA: { x: 670, y: 365 },
  FL: { x: 700, y: 440 },
  WV: { x: 690, y: 240 },
  VA: { x: 730, y: 255 },
  NC: { x: 730, y: 305 },
  SC: { x: 710, y: 345 },
  PA: { x: 730, y: 175 },
  NY: { x: 760, y: 130 },
  NJ: { x: 775, y: 195 },
  DE: { x: 775, y: 225 },
  MD: { x: 755, y: 230 },
  CT: { x: 805, y: 155 },
  RI: { x: 820, y: 160 },
  MA: { x: 820, y: 140 },
  VT: { x: 790, y: 95 },
  NH: { x: 805, y: 100 },
  ME: { x: 835, y: 70 },
};

// All 50 state abbreviations
const allStates = Object.keys(statePositions);

export default function USMap({ className }: USMapProps) {
  const router = useRouter();
  const [tooltip, setTooltip] = useState<{
    name: string;
    count: number;
    x: number;
    y: number;
  } | null>(null);

  const statesWithCounts = useMemo(() => getStatesWithCounts(), []);

  const countMap = useMemo(() => {
    const map: Record<string, { name: string; count: number }> = {};
    for (const s of statesWithCounts) {
      map[s.abbr] = { name: s.name, count: s.count };
    }
    return map;
  }, [statesWithCounts]);

  const maxCount = useMemo(() => {
    if (statesWithCounts.length === 0) return 1;
    return statesWithCounts[0].count;
  }, [statesWithCounts]);

  function getRadius(count: number): number {
    // Scale radius between 6 and 22 based on count
    const minR = 6;
    const maxR = 22;
    return minR + (count / maxCount) * (maxR - minR);
  }

  function getOpacity(count: number): number {
    // Scale opacity between 0.45 and 1 based on count
    return 0.45 + (count / maxCount) * 0.55;
  }

  return (
    <div className={className} style={{ position: 'relative' }}>
      <svg
        viewBox="0 0 960 600"
        xmlns="http://www.w3.org/2000/svg"
        style={{ width: '100%', height: 'auto' }}
        role="img"
        aria-label="Map of United States showing hot spring locations by state"
      >
        {/* Background */}
        <rect width="960" height="600" fill="transparent" />

        {/* Render states without springs first (gray dots) */}
        {allStates.map((abbr) => {
          const pos = statePositions[abbr];
          if (countMap[abbr]) return null;
          return (
            <circle
              key={abbr}
              cx={pos.x}
              cy={pos.y}
              r={5}
              fill="#d1d5db"
              stroke="#9ca3af"
              strokeWidth={0.5}
            />
          );
        })}

        {/* Render states with springs (teal dots, clickable) */}
        {allStates.map((abbr) => {
          const pos = statePositions[abbr];
          const data = countMap[abbr];
          if (!data) return null;
          const r = getRadius(data.count);
          const opacity = getOpacity(data.count);
          return (
            <circle
              key={abbr}
              cx={pos.x}
              cy={pos.y}
              r={r}
              fill={`rgba(26, 107, 90, ${opacity})`}
              stroke="#145244"
              strokeWidth={1}
              style={{ cursor: 'pointer', transition: 'r 0.2s, fill 0.2s' }}
              onClick={() => router.push(`/states/${abbr}`)}
              onMouseEnter={() =>
                setTooltip({
                  name: data.name,
                  count: data.count,
                  x: pos.x,
                  y: pos.y,
                })
              }
              onMouseLeave={() => setTooltip(null)}
              role="link"
              tabIndex={0}
              aria-label={`${data.name}: ${data.count} hot spring${data.count !== 1 ? 's' : ''}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  router.push(`/states/${abbr}`);
                }
              }}
            />
          );
        })}

        {/* State abbreviation labels */}
        {allStates.map((abbr) => {
          const pos = statePositions[abbr];
          const data = countMap[abbr];
          const r = data ? getRadius(data.count) : 5;
          // Only show label if dot is large enough
          if (r < 10) return null;
          return (
            <text
              key={`label-${abbr}`}
              x={pos.x}
              y={pos.y + 1}
              textAnchor="middle"
              dominantBaseline="central"
              fill="#fff"
              fontSize={r > 14 ? 11 : 9}
              fontWeight={600}
              style={{ pointerEvents: 'none', userSelect: 'none' }}
            >
              {abbr}
            </text>
          );
        })}
      </svg>

      {/* Tooltip */}
      {tooltip && (
        <div
          style={{
            position: 'absolute',
            left: `${(tooltip.x / 960) * 100}%`,
            top: `${(tooltip.y / 600) * 100}%`,
            transform: 'translate(-50%, -120%)',
            background: '#1a1a2e',
            color: '#fff',
            padding: '6px 12px',
            borderRadius: '6px',
            fontSize: '14px',
            fontWeight: 500,
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
            zIndex: 10,
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.3)',
          }}
        >
          <span style={{ fontWeight: 700 }}>{tooltip.name}</span>
          {' \u2014 '}
          {tooltip.count} hot spring{tooltip.count !== 1 ? 's' : ''}
        </div>
      )}
    </div>
  );
}
