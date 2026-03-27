import type { Metadata } from 'next';
import Link from 'next/link';
import { springs } from '@/data/springs';
import { getStatesWithCounts } from '@/data/states';

export const metadata: Metadata = {
  title: 'About SoakPlanet',
  description:
    'Learn about SoakPlanet, our mission to catalog every hot spring in America, our data methodology, and how we verify information across all listings.',
};

export default function AboutPage() {
  const statesCount = getStatesWithCounts().length;
  const totalReviews = springs.reduce((s, sp) => s + sp.review_count, 0);

  return (
    <>
      <section className="bg-gradient-to-br from-[#1a6b5a] via-teal-700 to-emerald-800 py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h1 className="text-3xl font-bold text-white md:text-5xl">About SoakPlanet</h1>
          <p className="mt-4 text-lg text-teal-100">
            Building the definitive guide to America&apos;s hot springs
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <div className="prose prose-slate max-w-none space-y-10">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Our Mission</h2>
            <p className="mt-3 leading-relaxed text-slate-600">
              SoakPlanet exists to be the single most complete and accurate source of hot spring
              information in the United States. We catalog every publicly accessible hot spring,
              thermal bath, and mineral pool — from world-famous resort destinations to remote
              backcountry soaks that only locals know about.
            </p>
            <p className="mt-3 leading-relaxed text-slate-600">
              With {springs.length} springs across {statesCount} states and over{' '}
              {(totalReviews / 1000).toFixed(0)}k community reviews, SoakPlanet is the resource
              that hot spring enthusiasts, travel planners, and outdoor adventurers rely on to
              discover, compare, and plan their next soak.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-800">How We Collect Data</h2>
            <p className="mt-3 leading-relaxed text-slate-600">
              Every listing on SoakPlanet is built from multiple authoritative sources to ensure
              accuracy and completeness:
            </p>
            <ul className="mt-4 space-y-3 text-slate-600">
              <li className="flex gap-3">
                <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1a6b5a]/10 text-xs font-bold text-[#1a6b5a]">1</span>
                <span><strong className="text-slate-800">NOAA Thermal Spring Catalog</strong> — We start with the National Oceanic and Atmospheric Administration&apos;s comprehensive catalog of thermal springs in the United States, which provides baseline geothermal data and GPS coordinates.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1a6b5a]/10 text-xs font-bold text-[#1a6b5a]">2</span>
                <span><strong className="text-slate-800">USGS Geothermal Databases</strong> — The U.S. Geological Survey provides geochemistry data, water temperature measurements, and mineral composition analysis that we cross-reference for each spring.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1a6b5a]/10 text-xs font-bold text-[#1a6b5a]">3</span>
                <span><strong className="text-slate-800">On-the-Ground Research</strong> — Our contributors visit springs in person to verify access routes, trail conditions, facility details, and current pricing. This ground-truth data is what sets SoakPlanet apart from automated aggregators.</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#1a6b5a]/10 text-xs font-bold text-[#1a6b5a]">4</span>
                <span><strong className="text-slate-800">Community Reports</strong> — Hot spring enthusiasts from across the country submit new springs, corrections, and updates through our platform. Every community submission is verified before publication.</span>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-800">How We Verify Information</h2>
            <p className="mt-3 leading-relaxed text-slate-600">
              Accuracy is our highest priority. Every listing goes through a multi-step
              verification process:
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-600">
              <li><strong className="text-slate-800">Cross-referencing:</strong> Each data point is verified against at least two independent sources — official land management records, geological surveys, and visitor reports.</li>
              <li><strong className="text-slate-800">GPS verification:</strong> Coordinates are validated against satellite imagery and topographic maps to ensure visitors can reliably locate each spring.</li>
              <li><strong className="text-slate-800">Temperature validation:</strong> Water temperatures are cross-referenced with USGS measurements and recent visitor reports. We note both source temperature and soaking temperature where they differ.</li>
              <li><strong className="text-slate-800">Regular updates:</strong> Listings are reviewed on a rolling basis and updated when conditions change — including seasonal closures, pricing changes, and access route modifications.</li>
              <li><strong className="text-slate-800">Community feedback loop:</strong> Visitors can flag outdated information, which triggers a re-verification cycle for the affected listing.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-800">Our Rating Methodology</h2>
            <p className="mt-3 leading-relaxed text-slate-600">
              SoakPlanet ratings reflect the collective experience of the hot spring community.
              Each spring&apos;s rating is calculated from visitor reviews on a 1-5 scale, covering:
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-slate-600">
              <li><strong className="text-slate-800">Water quality:</strong> Temperature consistency, mineral richness, and clarity</li>
              <li><strong className="text-slate-800">Setting and scenery:</strong> Natural beauty, surroundings, and ambiance</li>
              <li><strong className="text-slate-800">Accessibility:</strong> Ease of reaching the spring relative to its classification</li>
              <li><strong className="text-slate-800">Facilities:</strong> For developed springs and resorts — cleanliness, amenities, and maintenance</li>
              <li><strong className="text-slate-800">Overall experience:</strong> Would visitors return and recommend the spring to others?</li>
            </ul>
            <p className="mt-3 leading-relaxed text-slate-600">
              Ratings are weighted by recency so that current conditions are reflected more heavily
              than historical reviews. Springs with fewer than 10 reviews display the raw average
              with a note about limited data.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-800">Data Coverage and Updates</h2>
            <p className="mt-3 leading-relaxed text-slate-600">
              SoakPlanet currently covers {springs.length} hot springs across {statesCount} states,
              with a focus on the western United States where geothermal activity is most prevalent.
              We are actively expanding coverage to include every known thermal spring in the country.
            </p>
            <p className="mt-3 leading-relaxed text-slate-600">
              Our data is updated on a continuous basis. Pricing and access information is reviewed
              seasonally, and new springs are added as they are discovered and verified. All
              structured data is available through JSON-LD markup on individual spring pages for
              programmatic access.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-800">Why SoakPlanet Exists</h2>
            <p className="mt-3 leading-relaxed text-slate-600">
              Before SoakPlanet, finding reliable hot spring information meant piecing together
              data from outdated guidebooks, scattered forum posts, and incomplete map pins.
              Temperatures were often wrong, access directions were vague, and pricing information
              was years out of date.
            </p>
            <p className="mt-3 leading-relaxed text-slate-600">
              We built SoakPlanet to solve this problem — a single, authoritative source where
              every hot spring has verified coordinates, current pricing, accurate temperature
              readings, mineral composition, accessibility ratings, and honest community reviews.
              Whether you&apos;re planning a weekend road trip or a backcountry adventure,
              SoakPlanet gives you everything you need to find your perfect soak.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-800">Responsible Soaking</h2>
            <p className="mt-3 leading-relaxed text-slate-600">
              Hot springs are fragile natural resources. We encourage all visitors to practice Leave
              No Trace principles, respect clothing-optional norms, avoid disturbing natural
              formations, and follow local regulations. Many primitive springs are on public land
              and their preservation depends on responsible use by visitors like you.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-slate-800">Submit a Spring</h2>
            <p className="mt-3 leading-relaxed text-slate-600">
              Know of a hot spring we haven&apos;t listed yet? We&apos;d love to hear about it.
              Community contributions are what make SoakPlanet the most complete hot springs
              directory in the country.
            </p>
            <Link
              href="/springs"
              className="mt-4 inline-flex rounded-lg bg-[#1a6b5a] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#145a4b]"
            >
              Explore All Springs
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
