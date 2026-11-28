import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
for(const f of ['index.html','manifest.webmanifest','sw.js']) { if(!existsSync(join('dist',f))) throw new Error(`Missing distribution file: ${f}`); }
const html=readFileSync('dist/index.html','utf8');
if(!html.includes('/jyotish/')) throw new Error('Missing GitHub Pages base path');
console.log('Distribution structural checks passed (NOT offline astronomy certification)');
