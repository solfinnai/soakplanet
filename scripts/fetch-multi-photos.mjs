#!/usr/bin/env node

import { readFileSync, writeFileSync, existsSync } from 'fs';
import { join } from 'path';

const API_KEY = 'AIzaSyB5sJXrPLOATQrQBLUJ1HfEOn5E3jigeuw';
const RATE_LIMIT_MS = 200;

// Read the existing photo-urls.json
const photoUrlsPath = join(process.cwd(), 'scripts', 'photo-urls.json');
if (!existsSync(photoUrlsPath)) {
  console.error('❌ photo-urls.json not found');
  process.exit(1);
}

const photoUrls = JSON.parse(readFileSync(photoUrlsPath, 'utf8'));
console.log(`📸 Found ${Object.keys(photoUrls).length} springs with photos`);

const multiPhotos = {};

// Helper function to add delay between API calls
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Fetch photos for each spring that has a placeId
let processed = 0;
const total = Object.keys(photoUrls).length;

for (const [springId, springData] of Object.entries(photoUrls)) {
  if (!springData.placeId) {
    console.log(`⚠️  Skipping ${springId} - no placeId`);
    continue;
  }

  processed++;
  console.log(`🔄 Processing ${springId} (${processed}/${total})...`);

  try {
    // Step 1: Get photos from Places API
    const placesUrl = `https://places.googleapis.com/v1/places/${springData.placeId}?fields=photos&key=${API_KEY}`;
    const placesResponse = await fetch(placesUrl);
    
    if (!placesResponse.ok) {
      console.error(`❌ Places API error for ${springId}: ${placesResponse.status}`);
      await delay(RATE_LIMIT_MS);
      continue;
    }

    const placesData = await placesResponse.json();
    
    if (!placesData.photos || placesData.photos.length === 0) {
      console.log(`⚠️  No photos found for ${springId}`);
      await delay(RATE_LIMIT_MS);
      continue;
    }

    // Step 2: Get up to 5 photo URLs
    const photos = [];
    const maxPhotos = Math.min(5, placesData.photos.length);
    
    for (let i = 0; i < maxPhotos; i++) {
      const photo = placesData.photos[i];
      
      try {
        // Get the actual photo URL
        const photoUrl = `https://places.googleapis.com/v1/${photo.name}/media?maxHeightPx=800&maxWidthPx=1200&key=${API_KEY}&skipHttpRedirect=true`;
        const photoResponse = await fetch(photoUrl);
        
        if (photoResponse.ok) {
          const photoData = await photoResponse.json();
          
          photos.push({
            url: photoData.photoUri || photoUrl,
            attribution: photo.authorAttributions?.[0]?.displayName || 'Google Maps',
            width: photo.widthPx || 1200,
            height: photo.heightPx || 800
          });
        }
        
        // Rate limit between photo requests
        await delay(RATE_LIMIT_MS / 2);
        
      } catch (err) {
        console.error(`❌ Error fetching photo ${i} for ${springId}:`, err.message);
      }
    }

    if (photos.length > 0) {
      multiPhotos[springId] = {
        photos: photos,
        placeId: springData.placeId
      };
      console.log(`✅ Found ${photos.length} photos for ${springId}`);
    } else {
      console.log(`⚠️  No photos successfully fetched for ${springId}`);
    }

  } catch (error) {
    console.error(`❌ Error processing ${springId}:`, error.message);
  }

  // Rate limit between springs
  await delay(RATE_LIMIT_MS);
}

// Save the results
const outputPath = join(process.cwd(), 'scripts', 'multi-photos.json');
writeFileSync(outputPath, JSON.stringify(multiPhotos, null, 2));

console.log(`\n✅ Complete! Processed ${Object.keys(multiPhotos).length} springs with photos`);
console.log(`📁 Results saved to: ${outputPath}`);