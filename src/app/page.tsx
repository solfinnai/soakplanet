import Link from 'next/link';
import { springs, getFeaturedSprings, springPhotos, springReviews } from '@/data/springs';
import { getStatesWithCounts } from '@/data/states';
import SpringCard from '@/components/SpringCard';
import SearchBar from '@/components/SearchBar';
import Newsletter from '@/components/Newsletter';

export default function Home() {
  const featured = getFeaturedSprings().slice(0, 3);
  const states = getStatesWithCounts();
  const totalReviews = springs.reduce((s, sp) => s + sp.review_count, 0);
  const totalPhotos = Object.keys(springPhotos).reduce((total, springId) => 
    total + (springPhotos[springId]?.photos?.length || 0), 0
  );
  
  // Get top rated springs for the table
  const topRatedSprings = springs
    .filter(s => springReviews[s.id] && springReviews[s.id].reviewCount > 50)
    .sort((a, b) => (springReviews[b.id]?.rating || 0) - (springReviews[a.id]?.rating || 0))
    .slice(0, 10);

  // Get interesting Google reviews for showcase
  const bestReviews = Object.entries(springReviews)
    .filter(([_, data]) => data.topReviews && data.topReviews.length > 0)
    .flatMap(([springId, data]) => 
      data.topReviews
        .filter(review => review.rating === 5 && review.text.length > 100)
        .map(review => ({
          ...review,
          springId,
          springName: springs.find(s => s.id === springId)?.name || 'Unknown Spring'
        }))
    )
    .slice(0, 6);

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'SoakPlanet',
    url: 'https://soakplanet.com',
    description: 'Discover America\'s finest hot springs. Real photos. Real reviews. Real relaxation.',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://soakplanet.com/springs?q={search_term_string}',
      },
      'query-input': 'required name=search_term_string',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />

      {/* 1. HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&h=1080&fit=crop&auto=format&q=80"
          alt="Natural hot spring in misty mountains"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/60" />
        
        <div className="relative z-10 mx-auto max-w-5xl px-4 text-center">
          <h1 className="text-6xl font-bold text-white md:text-8xl lg:text-9xl font-dm-serif">
            SOAK PLANET
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-xl text-white/90 md:text-2xl">
            Discover America's finest hot springs. Real photos. Real reviews. Real relaxation.
          </p>
          
          {/* Stats Strip */}
          <div className="mx-auto mt-10 flex max-w-4xl flex-wrap items-center justify-center gap-6 text-sm font-medium text-white/80 sm:gap-8">
            <span>{springs.length}+ Hot Springs</span>
            <span>•</span>
            <span>{states.length} States</span>
            <span>•</span>
            <span>{Math.round(totalPhotos / 100) * 100}+ Photos</span>
            <span>•</span>
            <span>4.5★ Avg Rating</span>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="rounded-full border-2 border-white/30 p-2">
            <svg className="h-5 w-5 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </section>

      {/* 2. SEARCH/FILTER BAR */}
      <section className="relative -mt-20 z-30 mx-auto max-w-4xl px-4">
        <SearchBar />
      </section>

      {/* 3. FEATURED DESTINATIONS */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-wider text-[#c4633e]">✦ Popular Destinations</p>
          <h2 className="mt-4 text-4xl font-bold text-slate-800 md:text-5xl font-playfair">
            Your Perfect Soak Awaits
          </h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {featured.map((spring) => (
            <SpringCard key={spring.id} spring={spring} variant="featured" />
          ))}
        </div>
      </section>

      {/* 4. NOT YOUR AVERAGE DIRECTORY */}
      <section className="bg-[#faf7f2] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <p className="text-sm font-medium uppercase tracking-wider text-[#c4633e]">✦ 01 Why SoakPlanet</p>
              <h2 className="mt-4 text-4xl font-bold text-slate-800 md:text-5xl font-playfair">
                Not Your Average Hot Springs Directory
              </h2>
              <p className="mt-6 text-lg text-slate-600 leading-relaxed">
                Real Google Maps photos. Verified reviews. Insider tips from real soakers. We've mapped every thermal wonder in America with the detail and care it deserves.
              </p>
              <div className="mt-8 grid grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-2xl font-bold text-[#1a6b5a]">{springs.length}+</div>
                  <div className="text-xs text-slate-500 uppercase tracking-wide">Springs</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-[#1a6b5a]">{Math.round(totalPhotos / 100) * 100}+</div>
                  <div className="text-xs text-slate-500 uppercase tracking-wide">Photos</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-[#1a6b5a]">{Math.round(totalReviews / 1000)}k+</div>
                  <div className="text-xs text-slate-500 uppercase tracking-wide">Reviews</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative">
                <img
                  src={springPhotos[featured[0]?.id]?.photos?.[0]?.url || 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&h=400&fit=crop&auto=format&q=80'}
                  alt="Hot spring pool"
                  className="w-full rounded-2xl shadow-xl"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 h-32">
                <img
                  src={springPhotos[featured[1]?.id]?.photos?.[0]?.url || 'https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?w=400&h=300&fit=crop&auto=format&q=80'}
                  alt="Hot spring scenery"
                  className="w-full h-full object-cover rounded-xl shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. BROWSE BY STATE */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-sm font-medium uppercase tracking-wider text-[#c4633e]">✦ Explore by State</p>
            <h2 className="mt-4 text-4xl font-bold text-slate-800 md:text-5xl font-playfair">Pick Your State</h2>
          </div>

          {/* Filter Row */}
          <div className="mt-10 flex justify-center">
            <div className="flex gap-2 rounded-full bg-slate-100 p-1">
              {['All', 'West', 'Mountain', 'South', 'Northeast'].map((region) => (
                <button
                  key={region}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                    region === 'All' 
                      ? 'bg-white text-slate-800 shadow-sm' 
                      : 'text-slate-600 hover:text-slate-800'
                  }`}
                >
                  {region}
                </button>
              ))}
            </div>
          </div>

          {/* State Grid */}
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {states.slice(0, 15).map((state) => {
              const statePhotos: Record<string, string> = {
                AK: '1507662228758-08d030c4820b', AZ: '1474044159687-1ee9f3a51722',
                CA: '1449034446853-d30f0d798166', CO: '1464822759023-fed622ff2c3b',
                ID: '1506905925346-21bda4d32df4', MT: '1508193638397-1c4234db14d8',
                NV: '1519681393784-d120267933ba', NM: '1509316785289-025f5b846b35',
                OR: '1441974231531-c6227db76b6e', UT: '1469854523086-cc02fe5d8800',
                WY: '1486870591958-9b9d0d1dda99', WA: '1470071459604-3b5ec3a7fe05'
              };
              const photoId = statePhotos[state.abbr] || '1507525428034-b723cf961d3e';
              const bgUrl = `https://images.unsplash.com/photo-${photoId}?w=300&h=200&fit=crop&auto=format&q=80`;
              
              return (
                <Link
                  key={state.abbr}
                  href={`/states/${state.abbr}`}
                  className="group relative overflow-hidden rounded-2xl h-32 flex items-end transition duration-300 hover:shadow-lg hover:scale-105"
                >
                  <img
                    src={bgUrl}
                    alt={state.name}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="relative flex w-full items-center justify-between p-3">
                    <div>
                      <span className="font-semibold text-white drop-shadow text-sm">
                        {state.name}
                      </span>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-white/80">{state.count} springs</span>
                        {state.count > 10 && (
                          <span className="text-yellow-400 text-xs">⭐</span>
                        )}
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. TOP RATED SPRINGS */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-sm font-medium uppercase tracking-wider text-[#c4633e]">✦ Top Rated 2026</p>
            <h2 className="mt-4 text-4xl font-bold text-slate-800 md:text-5xl font-playfair">
              Highest Rated Hot Springs
            </h2>
          </div>
          
          <div className="mt-12 overflow-hidden rounded-2xl bg-[#faf7f2] shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-white/50">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Rank</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Spring</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Rating</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Type</th>
                    <th className="px-6 py-4 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {topRatedSprings.map((spring, index) => {
                    const review = springReviews[spring.id];
                    const imageUrl = springPhotos[spring.id]?.photos?.[0]?.url || getSpringImageUrl(spring);
                    
                    return (
                      <tr key={spring.id} className="hover:bg-white/50 transition">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center justify-center w-8 h-8 bg-[#1a6b5a] text-white rounded-full text-sm font-bold">
                            {index + 1}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <Link href={`/springs/${spring.id}`} className="flex items-center gap-4 group">
                            <img
                              src={imageUrl}
                              alt={spring.name}
                              className="w-12 h-12 rounded-lg object-cover"
                            />
                            <div>
                              <div className="text-sm font-medium text-slate-800 group-hover:text-[#1a6b5a] transition">
                                {spring.name}
                              </div>
                              <div className="text-sm text-slate-500">
                                {spring.city}, {spring.state}
                              </div>
                            </div>
                          </Link>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            <span className="text-yellow-400">⭐</span>
                            <span className="font-semibold">{review.rating}</span>
                            <span className="text-xs text-slate-500">({review.reviewCount})</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#1a6b5a]/10 text-[#1a6b5a] capitalize">
                            {spring.type}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">
                          {spring.free ? 'Free' : (spring.price_range || 'Varies')}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 7. GOOGLE REVIEWS SHOWCASE */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-sm font-medium uppercase tracking-wider text-[#c4633e]">✦ What Soakers Say</p>
            <h2 className="mt-4 text-4xl font-bold text-slate-800 md:text-5xl font-playfair">
              Real Reviews from Real Visitors
            </h2>
          </div>
          
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {bestReviews.map((review, index) => (
              <div key={index} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200/60">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400">⭐</span>
                  ))}
                </div>
                <p className="text-slate-600 leading-relaxed line-clamp-4">
                  "{review.text}"
                </p>
                <div className="mt-4 pt-4 border-t border-slate-100">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-semibold text-slate-800 text-sm">{review.author}</div>
                      <div className="text-xs text-slate-500">{review.springName}</div>
                    </div>
                    <div className="text-xs text-slate-400">
                      Google Review
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. NEWSLETTER */}
      <div className="mb-20">
        <Newsletter />
      </div>
    </>
  );
}

// Add the getSpringImageUrl import since we're using it in the component
import { getSpringImageUrl } from '@/data/springs';