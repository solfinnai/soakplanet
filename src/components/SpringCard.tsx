import Link from 'next/link';
import type { Spring } from '@/data/springs';
import { getSpringImageUrl, springPhotos, springReviews } from '@/data/springs';
import { getStateName } from '@/data/states';

interface SpringCardProps {
  spring: Spring;
  variant?: 'default' | 'featured';
}

export default function SpringCard({ spring, variant = 'default' }: SpringCardProps) {
  const imageUrl = springPhotos[spring.id]?.photos?.[0]?.url || getSpringImageUrl(spring);
  const reviewData = springReviews[spring.id];

  if (variant === 'featured') {
    return (
      <Link
        href={`/springs/${spring.id}`}
        className="group relative overflow-hidden rounded-2xl h-80 flex items-end shadow-lg ring-1 ring-black/5 transition duration-300 hover:shadow-2xl hover:scale-[1.02]"
      >
        <img
          src={imageUrl}
          alt={spring.name}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        
        {/* Google Rating Overlay */}
        {reviewData && (
          <div className="absolute top-4 right-4 flex items-center gap-1 rounded-full bg-black/30 px-3 py-1 text-xs font-bold text-white backdrop-blur-sm">
            <span>⭐ {reviewData.rating}</span>
            <span className="text-white/60">({reviewData.reviewCount})</span>
          </div>
        )}

        {/* Arrow Button */}
        <div className="absolute top-4 right-4 mt-10">
          <div className="rounded-full bg-white/20 p-2 backdrop-blur-sm transition group-hover:bg-white/30">
            <svg className="h-4 w-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>

        <div className="relative z-10 p-6 w-full">
          <h3 className="text-xl font-bold text-white drop-shadow-md">
            {spring.name}
          </h3>
          <p className="text-sm text-white/80">
            {spring.city}, {getStateName(spring.state)}
          </p>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/springs/${spring.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5 transition duration-300 hover:shadow-xl hover:ring-black/10"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={imageUrl}
          alt={spring.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
        <div className="absolute left-4 top-4 rounded-full bg-black/30 px-2.5 py-1 text-xs font-bold text-white backdrop-blur-sm">
          {spring.temperature_f}°F
        </div>
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-lg font-bold text-white drop-shadow-md">
            {spring.name}
          </h3>
          <p className="text-sm text-white/80">
            {spring.city}, {getStateName(spring.state)}
          </p>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        {reviewData ? (
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <span className="text-yellow-400">⭐</span>
              <span className="text-sm font-semibold">{reviewData.rating}</span>
            </div>
            <span className="text-xs text-slate-500">({reviewData.reviewCount} reviews)</span>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <span className="text-yellow-400">⭐</span>
              <span className="text-sm font-semibold">{spring.rating}</span>
            </div>
            <span className="text-xs text-slate-500">({spring.review_count} reviews)</span>
          </div>
        )}
        
        <p className="text-sm text-slate-600 line-clamp-2 flex-1">{spring.description}</p>
        
        <div className="mt-auto flex flex-wrap gap-1.5">
          <span className="rounded-full bg-[#1a6b5a]/10 px-2 py-0.5 text-xs font-medium text-[#1a6b5a]">
            {spring.type}
          </span>
          {spring.free && (
            <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-700">
              Free
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
