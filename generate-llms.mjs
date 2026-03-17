import { readFileSync, writeFileSync } from 'fs';

// Read springs.ts as text and extract data
const content = readFileSync('src/data/springs.ts', 'utf8');

// Extract spring entries using regex
const springRegex = /{\s*id:\s*['"]([^'"]+)['"]\s*,\s*name:\s*['"]([^'"]+)['"]\s*,\s*state:\s*['"]([^'"]+)['"]\s*,\s*city:\s*['"]([^'"]+)['"]/g;
const springs = [];
let match;
while ((match = springRegex.exec(content)) !== null) {
  springs.push({ id: match[1], name: match[2], state: match[3], city: match[4] });
}

const states = [...new Set(springs.map(s => s.state))].sort();

const llmsTxt = `# SoakAtlas - Hot Springs Directory
> Every hot spring in America. Mapped, reviewed, and ready for you.

## About
SoakAtlas is the most comprehensive hot springs directory in the United States, featuring ${springs.length} hot springs across ${states.length} states. We provide detailed information including temperatures, pricing, accessibility, amenities, and visitor tips for every thermal spring.

## Key Pages
- Homepage: https://hot-springs.vercel.app/
- All Springs: https://hot-springs.vercel.app/springs
- About: https://hot-springs.vercel.app/about

## States Covered (${states.length})
${states.map(s => `- ${s}: https://hot-springs.vercel.app/states/${s.toLowerCase().replace(/\s+/g, '-')}`).join('\n')}

## Spring Count by State
${states.map(s => `- ${s}: ${springs.filter(sp => sp.state === s).length} springs`).join('\n')}

## Data Coverage
- Total Springs: ${springs.length}
- States: ${states.length}
- Information per spring: name, location, temperature, type (natural/developed), difficulty, price range, best season, crowd level, amenities, description, tips
- Updated: March 2026
`;

const llmsFullTxt = llmsTxt + `\n## Complete Spring Listing\n${springs.map(s => `- ${s.name} (${s.city}, ${s.state}): https://hot-springs.vercel.app/springs/${s.id}`).join('\n')}\n`;

writeFileSync('public/llms.txt', llmsTxt);
writeFileSync('public/llms-full.txt', llmsFullTxt);
console.log(`✅ Generated llms.txt (${springs.length} springs, ${states.length} states)`);
