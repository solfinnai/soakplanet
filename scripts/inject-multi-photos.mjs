#!/usr/bin/env node

import { readFileSync, writeFileSync, existsSync } from 'fs';
import { join } from 'path';

const multiPhotosPath = join(process.cwd(), 'scripts', 'multi-photos.json');
if (!existsSync(multiPhotosPath)) {
  console.error('❌ multi-photos.json not found. Run fetch-multi-photos.mjs first.');
  process.exit(1);
}

const springsPath = join(process.cwd(), 'src', 'data', 'springs.ts');
if (!existsSync(springsPath)) {
  console.error('❌ springs.ts not found');
  process.exit(1);
}

console.log('📖 Reading multi-photos.json...');
const multiPhotos = JSON.parse(readFileSync(multiPhotosPath, 'utf8'));
console.log(`📸 Found ${Object.keys(multiPhotos).length} springs with multiple photos`);

console.log('📖 Reading springs.ts...');
const springsContent = readFileSync(springsPath, 'utf8');

// Find the springPhotos export line
const springPhotosRegex = /export const springPhotos: Record<string, string> = {/;
const match = springsContent.match(springPhotosRegex);

if (!match) {
  console.error('❌ Could not find springPhotos export in springs.ts');
  process.exit(1);
}

// Build the new springPhotos object with the new type signature
console.log('🔄 Generating new springPhotos export...');
let newSpringPhotos = 'export const springPhotos: Record<string, {photos: {url: string, attribution: string}[]}> = {\n';

for (const [springId, data] of Object.entries(multiPhotos)) {
  newSpringPhotos += `  '${springId}': {\n`;
  newSpringPhotos += '    photos: [\n';
  
  for (const photo of data.photos) {
    newSpringPhotos += `      {url: "${photo.url}", attribution: "${photo.attribution}"},\n`;
  }
  
  newSpringPhotos += '    ]\n';
  newSpringPhotos += '  },\n';
}

newSpringPhotos += '};';

// Find the current springPhotos section to replace
const startIdx = springsContent.indexOf('export const springPhotos: Record<string, string> = {');
if (startIdx === -1) {
  console.error('❌ Could not find springPhotos export start');
  process.exit(1);
}

// Find the end of the current export (look for the closing brace and semicolon)
let braceCount = 0;
let endIdx = startIdx;
let inString = false;
let stringChar = '';

for (let i = startIdx; i < springsContent.length; i++) {
  const char = springsContent[i];
  
  if (!inString) {
    if (char === '"' || char === "'") {
      inString = true;
      stringChar = char;
    } else if (char === '{') {
      braceCount++;
    } else if (char === '}') {
      braceCount--;
      if (braceCount === 0) {
        // Find the next semicolon
        for (let j = i + 1; j < springsContent.length; j++) {
          if (springsContent[j] === ';') {
            endIdx = j + 1;
            break;
          }
        }
        break;
      }
    }
  } else {
    if (char === stringChar && springsContent[i - 1] !== '\\') {
      inString = false;
      stringChar = '';
    }
  }
}

if (endIdx === startIdx) {
  console.error('❌ Could not find springPhotos export end');
  process.exit(1);
}

// Replace the old export with the new one
const newContent = springsContent.substring(0, startIdx) + newSpringPhotos + springsContent.substring(endIdx);

// Write the updated file
console.log('💾 Writing updated springs.ts...');
writeFileSync(springsPath, newContent);

console.log(`✅ Successfully updated springPhotos export with ${Object.keys(multiPhotos).length} springs!`);
console.log('🔧 Type signature changed from Record<string, string> to Record<string, {photos: {url: string, attribution: string}[]}>');