/**
 * Optimizes project images in public/projects/<id>/ and removes the sources:
 *
 * - desktop.png|jpg  -> desktop.webp (1280px wide, laptop mockup screen) and a
 *                       fresh cover.webp (1280x720, top-anchored crop)
 * - mobile.png|jpg   -> mobile.webp (540px wide, phone mockup screen)
 * - image.png|jpg|webp, cover.png|jpg -> cover.webp (1280px wide), for
 *                       projects that only have a single cover image
 *
 * An oversized cover.webp is re-compressed in place. Uses the sharp that ships
 * with Next, so no extra dependency.
 *
 * Usage: npm run covers:optimize
 */
import { readdir, rename, stat, unlink } from "node:fs/promises";
import path from "node:path";

import sharp from "sharp";

const root = path.resolve("public/projects");
const COVER_WIDTH = 1280;
const COVER_HEIGHT = 720;
const DESKTOP_WIDTH = 1280;
const MOBILE_WIDTH = 540;
const COVER_SOURCES = [
  "image.png",
  "image.jpg",
  "image.webp",
  "cover.png",
  "cover.jpg",
];

const exists = (file) =>
  stat(file).then(
    () => true,
    () => false,
  );

async function firstExisting(dir, names) {
  for (const name of names) {
    const candidate = path.join(dir, name);

    if (await exists(candidate)) return candidate;
  }

  return null;
}

/** Writes through a temp file so a failed encode never clobbers the target. */
async function writeWebp(pipeline, target) {
  const tmp = `${target}.tmp.webp`;

  await pipeline.webp({ quality: 80 }).toFile(tmp);
  if (await exists(target)) await unlink(target);
  await rename(tmp, target);

  return (await stat(target)).size;
}

const kb = (bytes) => `${Math.round(bytes / 1024)}KB`;

for (const entry of await readdir(root, { withFileTypes: true })) {
  if (!entry.isDirectory()) continue;

  const dir = path.join(root, entry.name);
  const cover = path.join(dir, "cover.webp");
  const desktopSource = await firstExisting(dir, ["desktop.png", "desktop.jpg"]);
  const mobileSource = await firstExisting(dir, ["mobile.png", "mobile.jpg"]);

  if (desktopSource) {
    const desktopSize = await writeWebp(
      sharp(desktopSource).resize({
        width: DESKTOP_WIDTH,
        withoutEnlargement: true,
      }),
      path.join(dir, "desktop.webp"),
    );
    const coverSize = await writeWebp(
      sharp(desktopSource)
        .resize(COVER_WIDTH, COVER_HEIGHT, { fit: "cover", position: "top" })
        .flatten({ background: "#ffffff" }),
      cover,
    );

    await unlink(desktopSource);
    console.log(
      `${entry.name}: desktop.webp ${kb(desktopSize)}, cover.webp ${kb(coverSize)}`,
    );
  }

  if (mobileSource) {
    const mobileSize = await writeWebp(
      sharp(mobileSource).resize({
        width: MOBILE_WIDTH,
        withoutEnlargement: true,
      }),
      path.join(dir, "mobile.webp"),
    );

    await unlink(mobileSource);
    console.log(`${entry.name}: mobile.webp ${kb(mobileSize)}`);
  }

  if (desktopSource) continue;

  let source = await firstExisting(dir, COVER_SOURCES);
  const hasCover = await exists(cover);

  if (!source && !hasCover) continue;

  if (!source) {
    // Only cover.webp present: re-compress it if it looks unoptimized.
    const metadata = await sharp(cover).metadata();
    const { size } = await stat(cover);

    if ((metadata.width ?? 0) <= COVER_WIDTH && size < 250 * 1024) {
      if (!mobileSource) console.log(`${entry.name}: already optimized`);
      continue;
    }
    source = cover;
  }

  const { size: before } = await stat(source);
  const after = await writeWebp(
    sharp(source)
      .resize({ width: COVER_WIDTH, withoutEnlargement: true })
      .flatten({ background: "#ffffff" }),
    cover,
  );

  if (source !== cover) await unlink(source);
  console.log(`${entry.name}: ${kb(before)} -> ${kb(after)} cover.webp`);
}
console.log("Done.");
