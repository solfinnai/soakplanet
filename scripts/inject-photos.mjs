#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Inject photo URLs from photo-urls.json into springs.ts
function injectPhotos() {
  console.log('🖼️ Injecting Google Maps photos into springs.ts...');
  
  // Read photo data
  const photoDataPath = path.join(__dirname, 'photo-urls.json');
  const springsPath = path.join(__dirname, '..', 'src', 'data', 'springs.ts');
  
  if (!fs.existsSync(photoDataPath)) {
    throw new Error('photo-urls.json not found. Run fetch-photos.mjs first.');
  }
  
  const photoData = JSON.parse(fs.readFileSync(photoDataPath, 'utf8'));
  const photoCount = Object.keys(photoData).length;
  console.log(`📖 Loaded ${photoCount} photo URLs from photo-urls.json`);
  
  // Read springs.ts content
  let springsContent = fs.readFileSync(springsPath, 'utf8');
  
  // Find the springPhotos object
  const photoExportStart = springsContent.indexOf('export const springPhotos: Record<string, string> = {');
  if (photoExportStart === -1) {
    throw new Error('Could not find springPhotos export in springs.ts');
  }
  
  const photoExportEnd = springsContent.indexOf('};', photoExportStart) + 2;
  
  // Build the new photo object
  let newPhotoExport = 'export const springPhotos: Record<string, string> = {\n';
  
  for (const [springId, photoInfo] of Object.entries(photoData)) {
    // Escape any quotes in the URL
    const escapedUrl = photoInfo.photoUrl.replace(/'/g, "\\'");
    newPhotoExport += `  '${springId}': '${escapedUrl}',\n`;
  }
  
  newPhotoExport += '};';
  
  // Replace the existing export
  const newContent = 
    springsContent.substring(0, photoExportStart) + 
    newPhotoExport + 
    springsContent.substring(photoExportEnd);
  
  // Write back to file
  fs.writeFileSync(springsPath, newContent, 'utf8');
  
  console.log(`✅ Successfully injected ${photoCount} photo URLs into springs.ts`);
  console.log(`📁 Updated: ${springsPath}`);
}

// Run the script
if (import.meta.url === `file://${process.argv[1]}`) {
  injectPhotos();
}

export { injectPhotos };