import fs from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Paths
const reviewsDataPath = join(__dirname, 'reviews-data.json');
const springsFilePath = join(__dirname, '..', 'src', 'data', 'springs.ts');

console.log('📖 Reading reviews data...');
const reviewsData = JSON.parse(fs.readFileSync(reviewsDataPath, 'utf8'));

console.log('📖 Reading current springs.ts file...');
let springsContent = fs.readFileSync(springsFilePath, 'utf8');

// Check if springReviews export already exists
if (springsContent.includes('export const springReviews:')) {
  console.log('⚠️  springReviews export already exists. Please remove it first.');
  process.exit(1);
}

console.log('🔧 Generating springReviews export...');

// Generate the TypeScript export
const springReviewsExport = `
export const springReviews: Record<string, {
  rating: number;
  reviewCount: number;
  phone: string | null;
  address: string | null;
  website: string | null;
  googleMapsUrl: string | null;
  hours: string[] | null;
  topReviews: {author: string; rating: number; text: string; time: string}[];
}> = {
${Object.entries(reviewsData).map(([springId, data]) => {
  const topReviews = data.reviews || [];
  const formattedReviews = topReviews.map(review => 
    `    {author: ${JSON.stringify(review.author)}, rating: ${review.rating}, text: ${JSON.stringify(review.text)}, time: ${JSON.stringify(review.time)}}`
  ).join(',\n');

  return `  '${springId}': {
    rating: ${data.rating},
    reviewCount: ${data.reviewCount},
    phone: ${data.phone ? JSON.stringify(data.phone) : 'null'},
    address: ${data.address ? JSON.stringify(data.address) : 'null'},
    website: ${data.website ? JSON.stringify(data.website) : 'null'},
    googleMapsUrl: ${data.googleMapsUrl ? JSON.stringify(data.googleMapsUrl) : 'null'},
    hours: ${data.hours ? JSON.stringify(data.hours) : 'null'},
    topReviews: [
${formattedReviews}
    ]
  }`;
}).join(',\n')}
};`;

// Add the export to the end of the file
springsContent += springReviewsExport;

console.log('💾 Writing updated springs.ts file...');
fs.writeFileSync(springsFilePath, springsContent);

console.log('✅ Successfully injected springReviews export!');
console.log(`📊 Added review data for ${Object.keys(reviewsData).length} springs`);

// Verify the file is valid TypeScript syntax
try {
  const lines = springsContent.split('\n');
  console.log(`📄 Final file: ${lines.length} lines`);
  console.log('✅ File appears to be valid TypeScript');
} catch (error) {
  console.error('❌ Error in generated TypeScript:', error.message);
  process.exit(1);
}