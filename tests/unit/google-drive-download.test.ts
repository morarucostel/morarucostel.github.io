import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import type { TestContext } from "node:test";
import { pathToFileURL } from "node:url";
import sharp from "sharp";
import { downloadGoogleDriveImage } from "../../scripts/google-drive-image.ts";

async function temporaryDirectory(t: TestContext) {
  const directory = await mkdtemp(join(tmpdir(), "drive-gallery-download-"));
  t.after(() => rm(directory, { recursive: true, force: true }));
  return pathToFileURL(`${directory}/`);
}

test("creates a 1 MB WebP gallery image and a full-resolution JPEG download from one Drive fetch", async (t) => {
  const root = await temporaryDirectory(t);
  const galleryDestination = new URL("gallery/image-drive.webp", root);
  const downloadDestination = new URL("public/downloads/image-medium-size.jpg", root);
  const source = await sharp({
    create: {
      width: 3,
      height: 2,
      channels: 3,
      background: "#397861",
    },
  })
    .jpeg()
    .toBuffer();
  let fetchCount = 0;

  t.mock.method(globalThis, "fetch", async () => {
    fetchCount++;
    return new Response(new Uint8Array(source), {
      headers: { "content-type": "image/jpeg" },
    });
  });

  await downloadGoogleDriveImage("shared-image-id", galleryDestination, downloadDestination);

  const galleryImage = await readFile(galleryDestination);
  const downloadImage = await readFile(downloadDestination);
  const galleryMetadata = await sharp(galleryImage).metadata();
  const downloadMetadata = await sharp(downloadImage).metadata();

  assert.equal(fetchCount, 1);
  assert.equal(galleryMetadata.format, "webp");
  assert.equal(downloadMetadata.format, "jpeg");
  assert.equal(downloadMetadata.width, 3);
  assert.equal(downloadMetadata.height, 2);
  assert(galleryImage.length <= 1_000_000);
  assert(downloadImage.length <= 10_000_000);
});
