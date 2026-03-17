'use client';

interface FilterState {
  type: string;
  difficulty: string;
  free: string;
  clothingOptional: string;
  temperatureMin: number;
  temperatureMax: number;
  sort: string;
  search: string;
}

interface FilterPanelProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
}

const selectClass =
  'rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-[#1a6b5a] focus:outline-none focus:ring-1 focus:ring-[#1a6b5a]/20';

export default function FilterPanel({ filters, onChange }: FilterPanelProps) {
  function set(key: keyof FilterState, value: string | number) {
    onChange({ ...filters, [key]: value });
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <input
        type="text"
        placeholder="Search springs..."
        value={filters.search}
        onChange={(e) => set('search', e.target.value)}
        className={`${selectClass} w-full sm:w-56`}
      />
      <select value={filters.type} onChange={(e) => set('type', e.target.value)} className={selectClass}>
        <option value="">All Types</option>
        <option value="natural">Natural</option>
        <option value="developed">Developed</option>
        <option value="resort">Resort</option>
        <option value="primitive">Primitive</option>
      </select>
      <select value={filters.difficulty} onChange={(e) => set('difficulty', e.target.value)} className={selectClass}>
        <option value="">All Difficulties</option>
        <option value="Easy">Easy</option>
        <option value="Moderate">Moderate</option>
        <option value="Challenging">Challenging</option>
      </select>
      <select value={filters.free} onChange={(e) => set('free', e.target.value)} className={selectClass}>
        <option value="">Free & Paid</option>
        <option value="true">Free Only</option>
        <option value="false">Paid Only</option>
      </select>
      <select
        value={filters.clothingOptional}
        onChange={(e) => set('clothingOptional', e.target.value)}
        className={selectClass}
      >
        <option value="">Any Dress Code</option>
        <option value="true">Clothing Optional</option>
        <option value="false">Clothing Required</option>
      </select>
      <select value={filters.sort} onChange={(e) => set('sort', e.target.value)} className={selectClass}>
        <option value="rating">Sort: Rating</option>
        <option value="name">Sort: Name</option>
        <option value="temperature">Sort: Temperature</option>
      </select>
    </div>
  );
}

export type { FilterState };
