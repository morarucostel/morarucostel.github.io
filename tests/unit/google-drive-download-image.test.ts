import assert from "node:assert/strict";
import { test } from "node:test";
import sharp from "sharp";
import { createGoogleDriveDownloadImage } from "../../scripts/google-drive-image.ts";

test("creates a high-resolution WebP download within the 10 MB budget", async () => {
  const width = 1280;
  const height = 800;
  const pixels = new Uint8Array(width * height * 3);
  let seed = 42;
  for (let i = 0; i < pixels.length; i++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    pixels[i] = seed >>> 24;
  }

  const source = await sharp(pixels, { raw: { width, height, channels: 3 } }).png().toBuffer();
  const result = await createGoogleDriveDownloadImage(source);
  const metadata = await sharp(result).metadata();

  assert.ok(result.length <= 10_000_000);
  assert.equal(metadata.format, "webp");
  assert.equal(metadata.width, width);
  assert.equal(metadata.height, height);
});
