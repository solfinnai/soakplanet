'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { springs } from '@/data/springs';
import SpringCard from '@/components/SpringCard';
import FilterPanel from '@/components/FilterPanel';
import type { FilterState } from '@/components/FilterPanel';
import { getStateName } from '@/data/states';
import { Suspense } from 'react';

function AllSpringsContent() {
  const searchParams = useSearchParams();
  const initialType = searchParams.get('type') || '';

  const [filters, setFilters] = useState<FilterState>({
    type: initialType,
    difficulty: '',
    free: '',
    clothingOptional: '',
    temperatureMin: 0,
    temperatureMax: 200,
    sort: 'rating',
    search: '',
  });

  let filtered = springs;

  if (filters.search) {
    const q = filters.search.toLowerCase();
    filtered = filtered.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.city.toLowerCase().includes(q) ||
        getStateName(s.state).toLowerCase().includes(q)
    );
  }
  if (filters.type) filtered = filtered.filter((s) => s.type === filters.type);
  if (filters.difficulty) filtered = filtered.filter((s) => s.difficulty === filters.difficulty);
  if (filters.free === 'true') filtered = filtered.filter((s) => s.free);
  if (filters.free === 'false') filtered = filtered.filter((s) => !s.free);
  if (filters.clothingOptional === 'true') filtered = filtered.filter((s) => s.clothing_optional);
  if (filters.clothingOptional === 'false') filtered = filtered.filter((s) => !s.clothing_optional);

  filtered = [...filtered].sort((a, b) => {
    if (filters.sort === 'rating') return b.rating - a.rating;
    if (filters.sort === 'temperature') return b.temperature_f - a.temperature_f;
    return a.name.localeCompare(b.name);
  });

  return (
    <>
      <section className="bg-gradient-to-br from-[#1a6b5a] via-teal-700 to-emerald-800 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h1 className="text-3xl font-bold text-white md:text-4xl">Explore All Springs</h1>
          <p className="mt-2 text-teal-100">
            {springs.length} hot springs across the United States
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <FilterPanel filters={filters} onChange={setFilters} />
        <p className="mt-4 text-sm text-slate-500">
          Showing {filtered.length} of {springs.length} springs
        </p>
        {filtered.length > 0 ? (
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((s) => (
              <SpringCard key={s.id} spring={s} />
            ))}
          </div>
        ) : (
          <p className="py-16 text-center text-slate-500">
            No springs match your filters. Try adjusting your search criteria.
          </p>
        )}
      </div>
    </>
  );
}

export default function AllSpringsPage() {
  return (
    <Suspense>
      <AllSpringsContent />
    </Suspense>
  );
}
