'use client';

import { useState } from 'react';
import { springs } from '@/data/springs';
import SpringCard from '@/components/SpringCard';

export default function StatePageContent({ stateAbbr, stateName }: { stateAbbr: string; stateName: string }) {
  const stateSprings = springs.filter((s) => s.state === stateAbbr);
  const [typeFilter, setTypeFilter] = useState('');
  const [sortBy, setSortBy] = useState('rating');

  let filtered = stateSprings;
  if (typeFilter) filtered = filtered.filter((s) => s.type === typeFilter);

  filtered = [...filtered].sort((a, b) => {
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'temperature') return b.temperature_f - a.temperature_f;
    return a.name.localeCompare(b.name);
  });

  const selectClass =
    'rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 focus:border-[#1a6b5a] focus:outline-none focus:ring-1 focus:ring-[#1a6b5a]/20';

  return (
    <>
      <section className="bg-gradient-to-br from-[#1a6b5a] via-teal-700 to-emerald-800 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h1 className="text-3xl font-bold text-white md:text-4xl">
            {stateName} Hot Springs
          </h1>
          <p className="mt-2 text-teal-100">
            {stateSprings.length} spring{stateSprings.length !== 1 ? 's' : ''} found
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="mb-8 flex flex-wrap items-center gap-3">
          <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className={selectClass}>
            <option value="">All Types</option>
            <option value="natural">Natural</option>
            <option value="developed">Developed</option>
            <option value="resort">Resort</option>
            <option value="primitive">Primitive</option>
          </select>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className={selectClass}>
            <option value="rating">Sort: Rating</option>
            <option value="name">Sort: Name</option>
            <option value="temperature">Sort: Temperature</option>
          </select>
        </div>

        {filtered.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((s) => (
              <SpringCard key={s.id} spring={s} />
            ))}
          </div>
        ) : (
          <p className="py-12 text-center text-slate-500">
            No springs found matching your filters.
          </p>
        )}
      </div>
    </>
  );
}
