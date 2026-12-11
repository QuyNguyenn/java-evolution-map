/** `npm run validate` – fails (exit 1) on any schema or semantic problem. */
import { loadContent } from './lib/content';
import { coverage, formatCoverage } from './lib/coverage';

const { content, problems } = loadContent();
if (problems.length > 0) {
  console.error(`✗ ${problems.length} problem(s) in content/:\n`);
  for (const p of problems) console.error(`  ${p.file}: ${p.message}`);
  process.exit(1);
}
console.log(
  `✓ content valid: ${content.features.length} features, ${content.tracks.length} tracks, ${content.versions.length} versions`,
);
if (process.argv.includes('--coverage')) console.log('\n' + formatCoverage(coverage(content)));
