// Sky Courier submission builder (Node 22, runs directly with `node main.ts`).
//
// Stages the playable game and its captures into the output folder, asks the
// vendored library for the canonical dossier.json, and renders dossier.html:
// a standalone page titled "Sky Courier" with every capture embedded inline,
// so it can be opened on its own without the screenshots folder beside it.
//
// The output folder is $MAKEFUN_OUTPUT_DIR when set, otherwise ./out
// beside this file; create the folder first when pointing the variable at it.

import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildDossier,
  DossierError,
  type DossierCaps,
} from './vendor/makefun-game.ts';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? join(repoRoot, 'out'));

// The gate limits the scorer enforces. The text budget shapes dossier.json;
// the other caps make this builder refuse an entry the scorer would refuse.
const limits: DossierCaps = {
  text_max_bytes: 163_840,
  screenshots: { max: 4, max_bytes: 256 * 1024 },
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1000,
};

interface Capture {
  file: string;
  caption: string;
}

// Narrative order for the dossier page: cover first, then how a flight unfolds.
const captures: Capture[] = [
  { file: 'cover.jpg', caption: 'Cover artwork' },
  { file: 'start.jpg', caption: 'Title and how-to screen' },
  { file: 'play.jpg', caption: 'Mid-flight over the dusk ridges' },
  { file: 'end.jpg', caption: 'End of the flight, the log book' },
];

function requireFile(path: string, what: string): void {
  if (!existsSync(path)) {
    throw new Error(`Sky Courier: missing ${what} (${path})`);
  }
}

function embeddedImage(file: string): string {
  const bytes = readFileSync(join(repoRoot, 'screenshots', file));
  return `data:image/jpeg;base64,${bytes.toString('base64')}`;
}

function renderDossierPage(): string {
  const figures = captures
    .map(
      ({ file, caption }) => `
      <figure>
        <img src="${embeddedImage(file)}" alt="${caption}">
        <figcaption>${caption}</figcaption>
      </figure>`,
    )
    .join('\n');

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Sky Courier</title>
<style>
  :root { color-scheme: dark; }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    background: linear-gradient(180deg, #1b2440 0%, #33254e 55%, #6b3a4a 100%);
    color: #eef4ff;
    font-family: "Avenir Next", "Segoe UI", system-ui, sans-serif;
  }
  main { width: min(960px, 92vw); margin: 0 auto; padding: 40px 0 56px; }
  header { text-align: center; margin-bottom: 32px; }
  h1 { margin: 0 0 10px; font-size: clamp(32px, 6vw, 52px); letter-spacing: .5px; }
  header p { margin: 0 auto; max-width: 560px; color: #c3d2ee; line-height: 1.55; }
  figure {
    margin: 0 0 28px;
    border: 1px solid rgba(255, 255, 255, .18);
    border-radius: 16px;
    overflow: hidden;
    background: rgba(9, 13, 30, .55);
  }
  img { display: block; width: 100%; height: auto; }
  figcaption { padding: 12px 16px; color: #b9c8e4; font-size: 15px; }
  footer { text-align: center; color: #8fa3c8; font-size: 14px; line-height: 1.6; }
</style>
</head>
<body>
<main>
  <header>
    <h1>Sky Courier</h1>
    <p>A paper plane races the sunset home with a pouch full of letters: thread the
       glowing rings, scoop up stars, ride the wind gusts, and slip past storm
       clouds and birds before the hull gives out.</p>
  </header>
${figures}
  <footer>
    Built by main.ts. The captures above are embedded as data URIs, and the
    canonical submission record beside this page is dossier.json.
  </footer>
</main>
</body>
</html>
`;
}

function main(): void {
  requireFile(join(repoRoot, 'game', 'index.html'), 'the playable page game/index.html');
  for (const { file } of captures) {
    requireFile(join(repoRoot, 'screenshots', file), `screenshot screenshots/${file}`);
  }

  mkdirSync(outputDir, { recursive: true });
  cpSync(join(repoRoot, 'game'), join(outputDir, 'game'), { recursive: true });
  cpSync(join(repoRoot, 'screenshots'), join(outputDir, 'screenshots'), { recursive: true });

  try {
    writeFileSync(join(outputDir, 'dossier.json'), buildDossier(outputDir, limits));
  } catch (error) {
    if (!(error instanceof DossierError)) throw error;
    console.error(`Sky Courier: dossier rejected: ${error.message}`);
    process.exitCode = 1;
    return;
  }

  writeFileSync(join(outputDir, 'dossier.html'), renderDossierPage());
  console.log(`Sky Courier dossier written to ${outputDir}`);
}

try {
  main();
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
