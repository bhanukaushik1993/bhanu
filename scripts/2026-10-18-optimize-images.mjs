// Builds web masters from the untouched originals in source-assets/originals.
// Output: src/assets/photos/*.jpg (rotated, resized, metadata incl. GPS stripped).
// next/image then serves AVIF/WebP variants at request time.
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const SRC = "source-assets/originals";
const OUT = "src/assets/photos";

// name -> [original file, max long edge]
const MANIFEST = {
  "portrait": ["IMG_2323.jpg", 2000],
  "stage-talk": ["PHOTO-2023-02-09-14-16-43 2.jpg", 1600],
  "stage-talk-wide": ["PHOTO-2023-02-09-14-16-44.jpg", 1600],
  "meta-event": ["058e09bd-ba2c-4731-95aa-79b71704b1eb.jpg", 1600],
  "inner-circle": ["Inner Circle Meet.jpeg", 2000],
  "gmac-plaque": ["IMG_7148.JPG", 2000],
  "certificate-handover": ["IMG_3649.JPG", 1800],
  "team-outside-venue": ["1c601e6f-aedd-4936-ac9f-8c694781e687.jpg", 1600],
  "group-lawn": ["PHOTO-2023-02-06-13-18-35.jpg", 1600],
  "group-auditorium": ["PHOTO-2023-02-09-14-13-55.jpg", 1024],
  "team-selfie": ["IMG_6074.HEIC", 1800],
};

await mkdir(OUT, { recursive: true });

for (const [name, [file, max]] of Object.entries(MANIFEST)) {
  const input = path.join(SRC, file);
  let pipeline;
  if (file.toLowerCase().endsWith(".heic")) {
    // sharp's prebuilt libvips has no HEVC decoder; use the JPEG converted with pillow-heif (see README).
    const fallback = "source-assets/converted/IMG_6074.jpg";
    pipeline = sharp(fallback);
  } else {
    pipeline = sharp(input);
  }
  const info = await pipeline
    .rotate()
    .resize({ width: max, height: max, fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(path.join(OUT, `${name}.jpg`));
  console.log(`${name}.jpg  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)} KB`);
}
