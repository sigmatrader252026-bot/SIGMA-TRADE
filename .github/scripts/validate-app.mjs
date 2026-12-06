import { readFileSync } from 'node:fs';
import { Script } from 'node:vm';

const html = readFileSync(new URL('../../index.html', import.meta.url), 'utf8');
const inlineScripts = [...html.matchAll(/<script(?![^>]*\\bsrc=)[^>]*>([\\s\\S]*?)<\\/script>/gi)]
  .map(match => match[1])
  .filter(source => source.trim());

if (!inlineScripts.length) throw new Error('No inline application scripts found.');
inlineScripts.forEach((source, index) => new Script(source, { filename: `inline-script-${index + 1}.js` }));

const ids = [...html.matchAll(/\\bid="([^"]+)"/g)].map(match => match[1]);
const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
if (duplicates.length) throw new Error(`Duplicate HTML IDs: ${[...new Set(duplicates)].join(', ')}`);

for (const required of [
  'manifest.webmanifest',
  'navigator.serviceWorker.register',
  'sigmaPracticeChart',
  'sigma-learning-files',
  'uploadLearningFileBtn',
  'SIGMA_SENTRY_DSN',
  'EDUCATIONAL MODE'
]) {
  if (!html.includes(required)) throw new Error(`Missing integration or safety marker: ${required}`);
}

console.log(`SIGMA-TRADER validation passed: ${inlineScripts.length} inline scripts, ${ids.length} unique IDs.`);
