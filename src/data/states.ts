import { springs } from './springs';

export const stateNames: Record<string, string> = {
  AL: 'Alabama', AK: 'Alaska', AZ: 'Arizona', AR: 'Arkansas', CA: 'California',
  CO: 'Colorado', CT: 'Connecticut', DE: 'Delaware', FL: 'Florida', GA: 'Georgia',
  HI: 'Hawaii', ID: 'Idaho', IL: 'Illinois', IN: 'Indiana', IA: 'Iowa',
  KS: 'Kansas', KY: 'Kentucky', LA: 'Louisiana', ME: 'Maine', MD: 'Maryland',
  MA: 'Massachusetts', MI: 'Michigan', MN: 'Minnesota', MS: 'Mississippi', MO: 'Missouri',
  MT: 'Montana', NE: 'Nebraska', NV: 'Nevada', NH: 'New Hampshire', NJ: 'New Jersey',
  NM: 'New Mexico', NY: 'New York', NC: 'North Carolina', ND: 'North Dakota', OH: 'Ohio',
  OK: 'Oklahoma', OR: 'Oregon', PA: 'Pennsylvania', RI: 'Rhode Island', SC: 'South Carolina',
  SD: 'South Dakota', TN: 'Tennessee', TX: 'Texas', UT: 'Utah', VT: 'Vermont',
  VA: 'Virginia', WA: 'Washington', WV: 'West Virginia', WI: 'Wisconsin', WY: 'Wyoming',
};

export function getStateName(abbr: string): string {
  return stateNames[abbr.toUpperCase()] || abbr;
}

export function getStatesWithCounts(): { abbr: string; name: string; count: number }[] {
  const counts: Record<string, number> = {};
  for (const s of springs) {
    counts[s.state] = (counts[s.state] || 0) + 1;
  }
  return Object.entries(counts)
    .map(([abbr, count]) => ({ abbr, name: stateNames[abbr] || abbr, count }))
    .sort((a, b) => b.count - a.count);
}

export function getStateAbbreviations(): string[] {
  return [...new Set(springs.map((s) => s.state))].sort();
}
