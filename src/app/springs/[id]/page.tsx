import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { springs, getSpringById, getSpringsByState, getSpringImageUrl, springPhotos, springReviews } from '@/data/springs';
import { getStateName } from '@/data/states';
import Badge from '@/components/Badge';
import RatingStars from '@/components/RatingStars';
import PhotoGallery from '@/components/PhotoGallery';

export function generateStaticParams() {
  return springs.map((s) => ({ id: s.id }));
}

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const spring = getSpringById(id);
  if (!spring) return {};
  const state = getStateName(spring.state);
  return {
    title: `${spring.name}, ${state} | SoakPlanet`,
    description: spring.description,
    openGraph: {
      title: `${spring.name} — ${state} Hot Spring`,
      description: spring.description,
      images: [{ url: springPhotos[spring.id]?.photos?.[0]?.url || getSpringImageUrl(spring, { w: 1200, h: 630 }) }],
    },
  };
}

export default async function SpringDetailPage({ params }: Props) {
  const { id } = await params;
  const spring = getSpringById(id);
  if (!spring) notFound();

  const stateName = getStateName(spring.state);
  const springPhoto = springPhotos[spring.id];
  const imageUrl = springPhoto?.photos?.[0]?.url || getSpringImageUrl(spring, { w: 1400, h: 600 });
  const reviewData = springReviews[spring.id];
  const nearby = getSpringsByState(spring.state)
    .filter((s) => s.id !== spring.id)
    .slice(0, 6);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'TouristAttraction'],
    additionalType: 'https://schema.org/TouristAttraction',
    name: spring.name,
    description: spring.description,
    address: {
      '@type': 'PostalAddress',
      addressLocality: spring.city,
      addressRegion: spring.state,
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: spring.lat,
      longitude: spring.lng,
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: spring.rating,
      reviewCount: spring.review_count,
      bestRating: 5,
    },
    isAccessibleForFree: spring.free,
    publicAccess: true,
    touristType: 'Hot spring enthusiasts',
    amenityFeature: spring.features.map((f) => ({
      '@type': 'LocationFeatureSpecification',
      name: f,
      value: true,
    })),
    containedInPlace: {
      '@type': 'AdministrativeArea',
      name: stateName,
    },
    ...(spring.website ? { url: spring.website } : {}),
  };

  const faqItems = [
    {
      q: `What is the water temperature at ${spring.name}?`,
      a: `The water temperature at ${spring.name} is ${spring.temperature_f}°F.`,
    },
    {
      q: `How much does ${spring.name} cost?`,
      a: spring.free
        ? `${spring.name} is free to visit.`
        : `${spring.name} costs ${spring.price_range || 'varies'} per person.`,
    },
    {
      q: `Is ${spring.name} clothing optional?`,
      a: spring.clothing_optional
        ? `Yes, ${spring.name} is clothing optional.`
        : `No, ${spring.name} requires swimwear.`,
    },
    {
      q: `What minerals are in the water at ${spring.name}?`,
      a: `The water at ${spring.name} contains ${spring.minerals.join(', ')}.`,
    },
    {
      q: `How difficult is it to get to ${spring.name}?`,
      a: `${spring.name} has a ${spring.difficulty.toLowerCase()} difficulty level with ${spring.accessibility.toLowerCase()} access.`,
    },
  ];

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  const quickStats = [
    { icon: '\u{1F321}\uFE0F', label: 'Temperature', value: `${spring.temperature_f}\u00B0F` },
    { icon: '\u{1F3CA}', label: 'Type', value: spring.type },
    { icon: '\u{1F97E}', label: 'Difficulty', value: spring.difficulty },
    { icon: '\u{1F4B0}', label: 'Price', value: spring.free ? 'Free' : spring.price_range || 'Varies' },
    { icon: '\u{1F4C5}', label: 'Best Season', value: spring.best_season },
    { icon: '\u{1F465}', label: 'Crowd Level', value: spring.crowd_level },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Hero with full-width image */}
      <section className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <img
          src={imageUrl}
          alt={spring.name}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />
        <div className="relative flex h-full flex-col justify-end">
          <div className="mx-auto w-full max-w-5xl px-4 pb-10 sm:px-6">
            <div className="flex flex-wrap items-center gap-2 text-sm text-white/70">
              <Link href="/" className="hover:text-white transition">Home</Link>
              <span>/</span>
              <Link href="/springs" className="hover:text-white transition">Springs</Link>
              <span>/</span>
              <Link href={`/states/${spring.state}`} className="hover:text-white transition">{stateName}</Link>
            </div>
            <h1 className="mt-3 text-4xl font-bold text-white md:text-5xl lg:text-6xl drop-shadow-lg">
              {spring.name}
            </h1>
            <p className="mt-2 text-lg text-white/80">
              {spring.city}, {stateName}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <RatingStars rating={spring.rating} count={spring.review_count} />
              <Badge label={spring.type} />
              <Badge label={spring.difficulty} />
              {spring.free && (
                <span className="rounded-full bg-green-500/80 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                  Free
                </span>
              )}
              {spring.clothing_optional && (
                <span className="rounded-full bg-purple-500/80 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                  Clothing Optional
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      {springPhoto?.photos && (
        <PhotoGallery springName={spring.name} photos={springPhoto.photos} />
      )}

      {/* Quick Stats Bar */}
      <section className="border-b border-slate-200/60 bg-white shadow-sm">
        <div className="mx-auto max-w-5xl overflow-x-auto px-4 sm:px-6">
          <div className="flex min-w-max gap-0 divide-x divide-slate-200">
            {quickStats.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center px-6 py-4 text-center">
                <span className="text-xl">{stat.icon}</span>
                <span className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-400">{stat.label}</span>
                <span className="mt-0.5 text-sm font-bold capitalize text-slate-800">{stat.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-3">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-10">
            {/* Description */}
            <div>
              <h2 className="text-2xl font-bold text-slate-800">About {spring.name}</h2>
              <p className="mt-4 text-lg leading-relaxed text-slate-600">{spring.description}</p>
            </div>

            {/* Info Grid */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {[
                { label: 'Access', value: spring.accessibility, icon: '\u{267F}' },
                { label: 'Overnight', value: spring.overnight ? 'Yes' : 'No', icon: '\u{1F3D5}\uFE0F' },
                { label: 'Clothing Optional', value: spring.clothing_optional ? 'Yes' : 'No', icon: '\u{1F459}' },
              ].map((item) => (
                <div key={item.label} className="rounded-xl bg-[#faf7f2] p-4 ring-1 ring-slate-200/60">
                  <span className="text-lg">{item.icon}</span>
                  <p className="mt-1 text-xs font-medium uppercase tracking-wider text-slate-400">{item.label}</p>
                  <p className="mt-0.5 text-base font-semibold capitalize text-slate-800">{item.value}</p>
                </div>
              ))}
            </div>

            {/* Features */}
            <div>
              <h2 className="text-2xl font-bold text-slate-800">Features</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {spring.features.map((f) => (
                  <span
                    key={f}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#1a6b5a]/10 px-4 py-2 text-sm font-medium text-[#1a6b5a]"
                  >
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {f}
                  </span>
                ))}
              </div>
            </div>

            {/* Minerals */}
            <div>
              <h2 className="text-2xl font-bold text-slate-800">Water Minerals</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {spring.minerals.map((m) => (
                  <span
                    key={m}
                    className="rounded-full border border-[#c4633e]/30 bg-[#c4633e]/10 px-4 py-2 text-sm font-medium text-[#c4633e]"
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>

            {/* FAQ */}
            <div>
              <h2 className="text-2xl font-bold text-slate-800">Frequently Asked Questions</h2>
              <dl className="mt-4 space-y-3">
                {faqItems.map((item) => (
                  <div key={item.q} className="rounded-xl bg-[#faf7f2] p-5 ring-1 ring-slate-200/60">
                    <dt className="font-semibold text-slate-800">{item.q}</dt>
                    <dd className="mt-2 text-slate-600">{item.a}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Google Reviews */}
            {reviewData?.topReviews && reviewData.topReviews.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-slate-800">Recent Google Reviews</h2>
                <div className="mt-4 space-y-4">
                  {reviewData.topReviews.slice(0, 3).map((review, index) => (
                    <div key={index} className="rounded-xl bg-white p-5 ring-1 ring-slate-200/60 shadow-sm">
                      <div className="flex items-center gap-2 mb-3">
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <span key={i} className={`text-sm ${i < review.rating ? 'text-yellow-400' : 'text-gray-200'}`}>⭐</span>
                          ))}
                        </div>
                        <span className="font-semibold text-slate-800 text-sm">{review.author}</span>
                        <span className="text-xs text-slate-500">• Google Review</span>
                      </div>
                      <p className="text-slate-600 leading-relaxed text-sm">
                        "{review.text}"
                      </p>
                      <div className="mt-3 text-xs text-slate-400">
                        {new Date(review.time).toLocaleDateString()}
                      </div>
                    </div>
                  ))}
                  {reviewData.googleMapsUrl && (
                    <div className="text-center">
                      <a
                        href={reviewData.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium text-[#1a6b5a] hover:underline"
                      >
                        Read all {reviewData.reviewCount} reviews on Google Maps
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar */}
          <aside className="space-y-6">
            {/* Plan Your Visit Card */}
            <div className="rounded-xl bg-white p-6 shadow-md ring-1 ring-slate-200/60">
              <h3 className="text-lg font-bold text-slate-800">Plan Your Visit</h3>
              
              {/* Google Rating */}
              {reviewData && (
                <div className="mt-4 flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={`text-lg ${i < Math.floor(reviewData.rating) ? 'text-yellow-400' : 'text-gray-200'}`}>⭐</span>
                    ))}
                  </div>
                  <span className="font-semibold text-slate-800">{reviewData.rating}</span>
                  <span className="text-sm text-slate-500">({reviewData.reviewCount.toLocaleString()} reviews)</span>
                </div>
              )}

              <div className="mt-4 space-y-3">
                {/* Address */}
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 text-lg">📍</span>
                  <div>
                    <p className="text-sm font-medium text-slate-700">
                      {reviewData?.address || `${spring.city}, ${stateName}`}
                    </p>
                    {reviewData?.googleMapsUrl ? (
                      <a
                        href={reviewData.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-[#1a6b5a] hover:underline"
                      >
                        Open in Google Maps
                      </a>
                    ) : (
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${spring.lat},${spring.lng}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-[#1a6b5a] hover:underline"
                      >
                        Get directions
                      </a>
                    )}
                  </div>
                </div>

                {/* Phone */}
                {reviewData?.phone && (
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 text-lg">📞</span>
                    <div>
                      <a
                        href={`tel:${reviewData.phone}`}
                        className="text-sm font-medium text-[#1a6b5a] hover:underline"
                      >
                        {reviewData.phone}
                      </a>
                    </div>
                  </div>
                )}

                {/* Hours */}
                {reviewData?.hours && (
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 text-lg">🕐</span>
                    <div>
                      <details className="text-sm">
                        <summary className="font-medium text-slate-700 cursor-pointer hover:text-[#1a6b5a]">
                          Hours of Operation
                        </summary>
                        <div className="mt-2 space-y-1">
                          {reviewData.hours.map((hour, index) => (
                            <p key={index} className="text-xs text-slate-600">{hour}</p>
                          ))}
                        </div>
                      </details>
                    </div>
                  </div>
                )}

                {/* Price */}
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 text-lg">💰</span>
                  <div>
                    <p className="text-sm font-medium text-slate-700">
                      {spring.free ? 'Free admission' : spring.price_range || 'Price varies'}
                    </p>
                  </div>
                </div>

                {/* Best Season */}
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 text-lg">📅</span>
                  <div>
                    <p className="text-sm font-medium text-slate-700">Best in {spring.best_season}</p>
                  </div>
                </div>
              </div>
              {spring.website && (
                <a
                  href={spring.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-[#1a6b5a] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#145a4b]"
                >
                  Visit Official Website
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              )}
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${spring.lat},${spring.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-[#1a6b5a] px-5 py-3 text-sm font-semibold text-[#1a6b5a] transition hover:bg-[#1a6b5a]/5"
              >
                Open in Google Maps
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </a>
            </div>

            {/* Map Placeholder */}
            <div className="overflow-hidden rounded-xl ring-1 ring-slate-200/60">
              <div className="relative h-48 bg-slate-200">
                <img
                  src={`https://maps.googleapis.com/maps/api/staticmap?center=${spring.lat},${spring.lng}&zoom=10&size=400x200&markers=color:red%7C${spring.lat},${spring.lng}&style=feature:water%7Celement:geometry.fill%7Ccolor:0xa3ccf2&key=placeholder`}
                  alt={`Map of ${spring.name}`}
                  className="h-full w-full object-cover opacity-0"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-teal-50 to-emerald-50">
                  <span className="text-3xl">{'\u{1F5FA}\uFE0F'}</span>
                  <p className="mt-2 text-sm font-medium text-slate-500">
                    {spring.lat.toFixed(4)}, {spring.lng.toFixed(4)}
                  </p>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${spring.lat},${spring.lng}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 text-xs font-medium text-[#1a6b5a] hover:underline"
                  >
                    View on Google Maps
                  </a>
                </div>
              </div>
            </div>

            {/* Nearby Springs */}
            <div>
              <h3 className="text-lg font-bold text-slate-800">
                More in {stateName}
              </h3>
              <div className="mt-4 space-y-3">
                {nearby.length > 0 ? (
                  nearby.map((s) => (
                    <Link
                      key={s.id}
                      href={`/springs/${s.id}`}
                      className="group flex items-center gap-3 rounded-xl bg-white p-3 shadow-sm ring-1 ring-slate-200/60 transition hover:shadow-md"
                    >
                      <img
                        src={springPhotos[s.id]?.photos?.[0]?.url || getSpringImageUrl(s, { w: 100, h: 100 })}
                        alt={s.name}
                        className="h-14 w-14 shrink-0 rounded-lg object-cover"
                        loading="lazy"
                      />
                      <span>
                        <span className="block text-sm font-semibold text-slate-800 group-hover:text-[#1a6b5a] transition-colors">{s.name}</span>
                        <span className="block text-xs text-slate-500">{s.city} &middot; {s.rating} stars &middot; {s.temperature_f}&deg;F</span>
                      </span>
                    </Link>
                  ))
                ) : (
                  <p className="text-sm text-slate-400">No other springs in {stateName} yet.</p>
                )}
              </div>
              <Link
                href={`/states/${spring.state}`}
                className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-[#1a6b5a] hover:underline"
              >
                All {stateName} springs
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </aside>
        </div>
      </div>

      {/* Nearby Springs Carousel (mobile-friendly horizontal scroll) */}
      {nearby.length > 0 && (
        <section className="border-t border-slate-200/60 bg-[#faf7f2] py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <h2 className="text-2xl font-bold text-slate-800">Nearby Hot Springs</h2>
            <p className="mt-2 text-slate-500">More springs to explore in {stateName}</p>
            <div className="mt-6 flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
              {nearby.map((s) => (
                <Link
                  key={s.id}
                  href={`/springs/${s.id}`}
                  className="group flex-shrink-0 w-64 overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-slate-200/60 transition hover:shadow-lg"
                >
                  <div className="relative h-36 overflow-hidden">
                    <img
                      src={springPhotos[s.id]?.photos?.[0]?.url || getSpringImageUrl(s)}
                      alt={s.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute bottom-2 left-3 right-3">
                      <p className="text-sm font-bold text-white">{s.name}</p>
                    </div>
                    <div className="absolute left-2 top-2 rounded-full bg-black/30 px-2 py-0.5 text-xs font-bold text-white backdrop-blur-sm">
                      {s.temperature_f}&deg;F
                    </div>
                  </div>
                  <div className="p-3">
                    <p className="text-xs text-slate-500">{s.city}</p>
                    <div className="mt-1 flex items-center gap-1">
                      <span className="text-xs font-medium text-amber-500">{'\u2605'}</span>
                      <span className="text-xs font-medium text-slate-700">{s.rating}</span>
                      <span className="text-xs text-slate-400">({s.review_count.toLocaleString()})</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
