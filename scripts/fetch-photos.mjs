#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const API_KEY = 'AIzaSyB5sJXrPLOATQrQBLUJ1HfEOn5E3jigeuw';
const DELAY_MS = 200; // Rate limiting
const BATCH_SIZE = 50;

// Extract spring data from the TypeScript file
function extractSpringData() {
  const springsPath = path.join(__dirname, '..', 'src', 'data', 'springs.ts');
  const content = fs.readFileSync(springsPath, 'utf8');
  
  // Find the springs array
  const arrayStart = content.indexOf('export const springs: Spring[] = [');
  if (arrayStart === -1) {
    throw new Error('Could not find springs array in springs.ts');
  }
  
  const arrayContent = content.substring(arrayStart);
  const springs = [];
  
  // Parse the springs data (simplified regex approach)
  const springMatches = arrayContent.matchAll(/{\s*id:\s*['"]([^'"]*)['"],[^}]*name:\s*['"]([^'"]*)['"],[^}]*state:\s*['"]([^'"]*)['"],[^}]*city:\s*['"]([^'"]*)['"]/g);
  
  for (const match of springMatches) {
    springs.push({
      id: match[1],
      name: match[2],
      state: match[3],
      city: match[4]
    });
  }
  
  return springs;
}

// Sleep function for rate limiting
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Search for a place using Google Places Text Search API
async function searchPlace(springName, city, state) {
  const query = `${springName} ${city} ${state} hot spring`;
  
  try {
    const response = await fetch('https://places.googleapis.com/v1/places:searchText', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': API_KEY,
        'X-Goog-FieldMask': 'places.id,places.displayName,places.photos'
      },
      body: JSON.stringify({
        textQuery: query
      })
    });

    if (!response.ok) {
      throw new Error(`Search failed: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    
    if (!data.places || data.places.length === 0) {
      return null;
    }

    const place = data.places[0];
    
    if (!place.photos || place.photos.length === 0) {
      return { placeId: place.id, photos: [] };
    }

    return {
      placeId: place.id,
      displayName: place.displayName?.text || springName,
      photos: place.photos
    };
  } catch (error) {
    console.error(`Error searching for ${springName}:`, error.message);
    return null;
  }
}

// Get photo URL from Google Places Photo API
async function getPhotoUrl(photoReference) {
  try {
    const response = await fetch(`https://places.googleapis.com/v1/${photoReference.name}/media?maxHeightPx=800&maxWidthPx=1200&key=${API_KEY}&skipHttpRedirect=true`, {
      method: 'GET'
    });

    if (!response.ok) {
      throw new Error(`Photo fetch failed: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return {
      photoUri: data.photoUri,
      attribution: photoReference.authorAttributions?.[0]?.displayName || 'Google Maps contributor'
    };
  } catch (error) {
    console.error(`Error getting photo URL:`, error.message);
    return null;
  }
}

// Main function
async function main() {
  console.log('🏔️ Starting Google Places photo fetcher...');
  
  // Extract spring data
  console.log('📖 Parsing springs.ts...');
  const springs = extractSpringData();
  console.log(`Found ${springs.length} springs to process`);
  
  const results = {};
  let processed = 0;
  let found = 0;
  
  // Process springs in batches
  for (let i = 0; i < springs.length; i += BATCH_SIZE) {
    const batch = springs.slice(i, Math.min(i + BATCH_SIZE, springs.length));
    console.log(`\n🔍 Processing batch ${Math.floor(i/BATCH_SIZE) + 1}/${Math.ceil(springs.length/BATCH_SIZE)} (${batch.length} springs)...`);
    
    for (const spring of batch) {
      console.log(`  Searching: ${spring.name}, ${spring.city}, ${spring.state}`);
      
      // Search for the place
      const placeData = await searchPlace(spring.name, spring.city, spring.state);
      await sleep(DELAY_MS);
      
      processed++;
      
      if (!placeData || !placeData.photos || placeData.photos.length === 0) {
        console.log(`    ❌ No photos found`);
        continue;
      }
      
      // Get the first photo URL
      const firstPhoto = placeData.photos[0];
      const photoData = await getPhotoUrl(firstPhoto);
      await sleep(DELAY_MS);
      
      if (photoData) {
        results[spring.id] = {
          photoUrl: photoData.photoUri,
          placeId: placeData.placeId,
          attribution: photoData.attribution
        };
        found++;
        console.log(`    ✅ Found photo (${photoData.attribution})`);
      } else {
        console.log(`    ❌ Failed to get photo URL`);
      }
      
      // Progress update
      if (processed % 10 === 0) {
        console.log(`\n📊 Progress: ${processed}/${springs.length} processed, ${found} photos found`);
      }
    }
    
    // Small delay between batches
    if (i + BATCH_SIZE < springs.length) {
      console.log(`⏱️  Batch complete, pausing for ${DELAY_MS * 2}ms...`);
      await sleep(DELAY_MS * 2);
    }
  }
  
  // Save results
  const outputPath = path.join(__dirname, 'photo-urls.json');
  fs.writeFileSync(outputPath, JSON.stringify(results, null, 2), 'utf8');
  
  console.log(`\n🎉 Complete!`);
  console.log(`📊 Final Stats:`);
  console.log(`  - Total springs: ${springs.length}`);
  console.log(`  - Photos found: ${found}`);
  console.log(`  - Success rate: ${((found / springs.length) * 100).toFixed(1)}%`);
  console.log(`  - Results saved to: ${outputPath}`);
}

// Run the script
if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch(console.error);
}

export { main };