/**
 * Featured Listings — businesses that pay $49/mo to be highlighted
 * Currently empty — will be populated as businesses sign up
 * 
 * To add a featured listing:
 * 1. Business pays via Stripe ($49/mo)
 * 2. Add their spring ID here with metadata
 * 3. They get: gold badge, top of state page, "Featured" section on homepage
 */

export interface FeaturedListing {
  springId: string;
  businessName: string;
  website?: string;
  bookingUrl?: string;
  specialOffer?: string;  // e.g. "10% off with code SOAK10"
  featuredSince: string;  // ISO date
  plan: 'basic' | 'premium';  // basic=$49/mo, premium=$99/mo (includes homepage)
}

// Active featured listings
export const featuredListings: FeaturedListing[] = [
  // Example (commented out — uncomment when first customer signs up):
  // {
  //   springId: 'strawberry-park-hot-springs',
  //   businessName: 'Strawberry Park Hot Springs',
  //   website: 'https://strawberryhotsprings.com',
  //   bookingUrl: 'https://strawberryhotsprings.com/book',
  //   specialOffer: '10% off weekday visits with code SOAK10',
  //   featuredSince: '2026-03-15',
  //   plan: 'premium',
  // },
];

export function isFeatured(springId: string): FeaturedListing | undefined {
  return featuredListings.find(f => f.springId === springId);
}

export function getFeaturedByState(state: string, allSprings: Array<{ id: string; state: string }>): FeaturedListing[] {
  const stateSpringIds = allSprings.filter(s => s.state === state).map(s => s.id);
  return featuredListings.filter(f => stateSpringIds.includes(f.springId));
}
