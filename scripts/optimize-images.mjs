// Pre-generates modern image formats for the static export.
//
// `output: "export"` disables Next's on-the-fly image optimizer, so we bake
// .avif and .webp siblings next to every source .jpg at author time. The
// <Photo> component (src/components/Photo.tsx) serves those with a JPG
// fallback. The social-share image (public/og.png) is a picture of the home page.
//
//   npm run optimize:images          # create missing .avif/.webp
//   FORCE=1 npm run optimize:images  # also recompress the source JPGs, rebuild all
//
// The default run is idempotent: existing siblings are skipped and the source
// JPGs are never mutated (avoids cumulative lossy-on-lossy degradation).

import sharp from "sharp";
import { readdirSync, existsSync } from "fs";
import { join } from "path";

const FORCE = process.env.FORCE === "1";
const publicDir = "public";
const photosDir = join(publicDir, "photos");

const WEBP = { quality: 72 };
const AVIF = { quality: 50, effort: 4 };
const JPEG = { quality: 72, mozjpeg: true };

function jpgTargets() {
  const files = [];
  for (const f of readdirSync(photosDir)) {
    if (/\.jpe?g$/i.test(f)) files.push(join(photosDir, f));
  }
  return files;
}

async function processJpg(jpgPath) {
  const webp = jpgPath.replace(/\.jpe?g$/i, ".webp");
  const avif = jpgPath.replace(/\.jpe?g$/i, ".avif");

  if (FORCE || !existsSync(webp)) {
    await sharp(jpgPath).webp(WEBP).toFile(webp);
    console.log("  webp  ", webp);
  }
  if (FORCE || !existsSync(avif)) {
    await sharp(jpgPath).avif(AVIF).toFile(avif);
    console.log("  avif  ", avif);
  }
  if (FORCE) {
    const buf = await sharp(jpgPath).jpeg(JPEG).toBuffer();
    await sharp(buf).toFile(jpgPath);
    console.log("  jpeg↺ ", jpgPath);
  }
}

// The opening photograph, in the three widths Hero.tsx asks for.
async function buildHero() {
  for (const width of [720, 1000, 1400]) {
    const out = join(publicDir, `hero-${width}`);
    if (!FORCE && existsSync(`${out}.avif`)) continue;
    const src = sharp(join(publicDir, "hero.jpg")).resize({ width });
    await src.clone().webp(WEBP).toFile(`${out}.webp`);
    await src.clone().avif(AVIF).toFile(`${out}.avif`);
  }
}

async function main() {
  console.log(`optimize-images (FORCE=${FORCE ? "1" : "0"})`);
  await buildHero();
  for (const jpg of jpgTargets()) {
    console.log(jpg);
    await processJpg(jpg);
  }
  console.log("done");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
