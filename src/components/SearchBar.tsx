'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SearchBar({ className }: { className?: string }) {
  const [filters, setFilters] = useState({
    state: '',
    type: '',
    price: '',
    season: ''
  });
  const router = useRouter();

  const handleExplore = () => {
    const params = new URLSearchParams();
    if (filters.state) params.set('state', filters.state);
    if (filters.type) params.set('type', filters.type);
    if (filters.price) params.set('price', filters.price);
    if (filters.season) params.set('season', filters.season);
    
    router.push(`/springs${params.toString() ? `?${params.toString()}` : ''}`);
  };

  return (
    <div className={`relative ${className || ''}`}>
      <div className="bg-[#0a1628] rounded-2xl p-6 shadow-2xl">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
          {/* State Dropdown */}
          <div className="space-y-1">
            <label className="block text-xs font-medium text-white/70">State</label>
            <select
              value={filters.state}
              onChange={(e) => setFilters({ ...filters, state: e.target.value })}
              className="w-full rounded-lg border-0 bg-white/10 px-3 py-2.5 text-white text-sm placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/20"
            >
              <option value="">Any State</option>
              <option value="CO">Colorado</option>
              <option value="CA">California</option>
              <option value="OR">Oregon</option>
              <option value="ID">Idaho</option>
              <option value="WY">Wyoming</option>
              <option value="MT">Montana</option>
              <option value="UT">Utah</option>
              <option value="NV">Nevada</option>
              <option value="NM">New Mexico</option>
              <option value="AZ">Arizona</option>
            </select>
          </div>

          {/* Type Dropdown */}
          <div className="space-y-1">
            <label className="block text-xs font-medium text-white/70">Type</label>
            <select
              value={filters.type}
              onChange={(e) => setFilters({ ...filters, type: e.target.value })}
              className="w-full rounded-lg border-0 bg-white/10 px-3 py-2.5 text-white text-sm placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/20"
            >
              <option value="">Any Type</option>
              <option value="natural">Natural</option>
              <option value="resort">Resort</option>
              <option value="developed">Developed</option>
              <option value="primitive">Primitive</option>
            </select>
          </div>

          {/* Price Dropdown */}
          <div className="space-y-1">
            <label className="block text-xs font-medium text-white/70">Price</label>
            <select
              value={filters.price}
              onChange={(e) => setFilters({ ...filters, price: e.target.value })}
              className="w-full rounded-lg border-0 bg-white/10 px-3 py-2.5 text-white text-sm placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/20"
            >
              <option value="">Any Price</option>
              <option value="free">Free</option>
              <option value="$">$ (Under $15)</option>
              <option value="$$">$$ ($15-30)</option>
              <option value="$$$">$$$ ($30+)</option>
            </select>
          </div>

          {/* Season Dropdown */}
          <div className="space-y-1">
            <label className="block text-xs font-medium text-white/70">Season</label>
            <select
              value={filters.season}
              onChange={(e) => setFilters({ ...filters, season: e.target.value })}
              className="w-full rounded-lg border-0 bg-white/10 px-3 py-2.5 text-white text-sm placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-white/20"
            >
              <option value="">Any Season</option>
              <option value="Year-round">Year-round</option>
              <option value="Spring-Fall">Spring-Fall</option>
              <option value="Winter">Winter</option>
              <option value="Summer">Summer</option>
            </select>
          </div>
        </div>

        {/* Explore Button */}
        <div className="mt-6">
          <button
            onClick={handleExplore}
            className="w-full rounded-xl bg-white px-8 py-3 font-semibold text-[#0a1628] transition hover:bg-white/90 sm:w-auto"
          >
            Explore Springs
          </button>
        </div>
      </div>
    </div>
  );
}