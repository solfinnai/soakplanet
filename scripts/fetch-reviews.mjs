import fs from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const API_KEY = 'AIzaSyB5sJXrPLOATQrQBLUJ1HfEOn5E3jigeuw';
const RATE_LIMIT_MS = 200;

// Load existing photo data to get place IDs
const photoData = JSON.parse(fs.readFileSync(join(__dirname, 'photo-urls.json'), 'utf8'));

async function fetchPlaceDetails(placeId) {
  const fields = [
    'rating',
    'userRatingCount', 
    'currentOpeningHours',
    'nationalPhoneNumber',
    'formattedAddress',
    'websiteUri',
    'googleMapsUri',
    'reviews'
  ].join(',');
  
  const url = `https://places.googleapis.com/v1/places/${placeId}?fields=${fields}&key=${API_KEY}`;
  
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    return await response.json();
  } catch (error) {
    console.error(`Error fetching place ${placeId}:`, error.message);
    return null;
  }
}

function formatHours(openingHours) {
  if (!openingHours?.weekdayDescriptions) return null;
  return openingHours.weekdayDescriptions;
}

function formatReviews(reviews) {
  if (!reviews || !Array.isArray(reviews)) return [];
  
  return reviews
    .slice(0, 3) // Top 3 reviews
    .map(review => ({
      author: review.authorAttribution?.displayName || 'Anonymous',
      rating: review.rating || 0,
      text: (review.text?.text || '').substring(0, 200) + (review.text?.text?.length > 200 ? '...' : ''),
      time: review.publishTime || new Date().toISOString().split('T')[0]
    }));
}

async function main() {
  console.log('🔍 Starting Google Reviews fetch for', Object.keys(photoData).length, 'springs');
  
  const reviewsData = {};
  const springIds = Object.keys(photoData);
  let completed = 0;
  let errors = 0;

  for (const springId of springIds) {
    const placeId = photoData[springId]?.placeId;
    
    if (!placeId) {
      console.log(`⚠️  No placeId for ${springId}, skipping`);
      continue;
    }

    const placeDetails = await fetchPlaceDetails(placeId);
    
    if (placeDetails) {
      reviewsData[springId] = {
        rating: placeDetails.rating || 0,
        reviewCount: placeDetails.userRatingCount || 0,
        phone: placeDetails.nationalPhoneNumber || null,
        address: placeDetails.formattedAddress || null,
        website: placeDetails.websiteUri || null,
        googleMapsUrl: placeDetails.googleMapsUri || null,
        hours: formatHours(placeDetails.currentOpeningHours),
        reviews: formatReviews(placeDetails.reviews)
      };
      completed++;
    } else {
      errors++;
    }

    // Log progress every 50 springs
    if ((completed + errors) % 50 === 0) {
      console.log(`📊 Progress: ${completed + errors}/${springIds.length} processed (${completed} successful, ${errors} errors)`);
    }

    // Rate limiting
    if (completed + errors < springIds.length) {
      await new Promise(resolve => setTimeout(resolve, RATE_LIMIT_MS));
    }
  }

  console.log(`✅ Fetch complete! ${completed} successful, ${errors} errors`);
  
  // Save results
  const outputPath = join(__dirname, 'reviews-data.json');
  fs.writeFileSync(outputPath, JSON.stringify(reviewsData, null, 2));
  console.log(`💾 Saved reviews data to ${outputPath}`);
  console.log(`📊 Final stats: ${Object.keys(reviewsData).length} springs with review data`);
}

main().catch(console.error);