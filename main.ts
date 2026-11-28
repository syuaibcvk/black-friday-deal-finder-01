// Sale Signal hand-in program (Node 22, standard library only).
// The entry is the static site in app/ plus the screenshots in screenshots/.
// This program copies both into the output directory and writes dossier.json
// using the vendored make.fun frontend library, unchanged, so the scorer can
// rebuild the same dossier byte for byte. Outside the grader container,
// MAKEFUN_OUTPUT_DIR stands in for /output.

import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer caps the whole output (1,000 entries, 64 MiB) and app/ within
// it; this site is a handful of small files, so the dossier limits below are
// passed through exactly as the gate applies them.
mkdirSync(outputDir, { recursive: true });
cpSync(join(repoRoot, 'app'), join(outputDir, 'app'), { recursive: true });
cpSync(join(repoRoot, 'screenshots'), join(outputDir, 'screenshots'), { recursive: true });

const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);
