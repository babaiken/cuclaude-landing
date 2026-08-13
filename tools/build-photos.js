'use strict';

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const SOURCE_DIR = path.join(ROOT, 'images', 'photos');
const OUTPUT_DIR = path.join(ROOT, 'images', 'team');
const FFMPEG = process.env.FFMPEG || 'ffmpeg';

const ORIGINAL_WIDTH = 928;
const SQUARE_CROP_TOP_OFFSET = 60;
const TILE_DISPLAY_WIDTH = 360;
const SCALES = [1, 2];
const WEBP_QUALITY = '82';
const JPEG_QUALITY = '4';

const PUBLISHED_PORTRAITS = [
  { source: 'mikita.jpg', slug: 'mikita-anisimau' },
  { source: 'leo.jpg', slug: 'leanid-kopats' },
  { source: 'artur.jpg', slug: 'artur-klimovich' },
  { source: 'yauheni.jpg', slug: 'yauheni-bakhar' }
];

function squareCropAndScaleFilter(width) {
  return 'crop=' + ORIGINAL_WIDTH + ':' + ORIGINAL_WIDTH + ':0:' + SQUARE_CROP_TOP_OFFSET +
    ',scale=' + width + ':' + width + ':flags=lanczos';
}

function encode(sourcePath, outputPath, filter, codecArgs) {
  execFileSync(FFMPEG, ['-y', '-loglevel', 'error', '-i', sourcePath, '-vf', filter]
    .concat(codecArgs, ['-frames:v', '1', '-update', '1', outputPath]), { stdio: 'pipe' });
}

function variantName(slug, scale, extension) {
  return slug + (scale === 1 ? '' : '@' + scale + 'x') + '.' + extension;
}

function buildPortrait(portrait) {
  const sourcePath = path.join(SOURCE_DIR, portrait.source);
  if (!fs.existsSync(sourcePath)) throw new Error('missing original: ' + sourcePath);

  const written = [];
  SCALES.forEach(function (scale) {
    const filter = squareCropAndScaleFilter(TILE_DISPLAY_WIDTH * scale);

    const webpName = variantName(portrait.slug, scale, 'webp');
    encode(sourcePath, path.join(OUTPUT_DIR, webpName), filter,
      ['-c:v', 'libwebp', '-quality', WEBP_QUALITY, '-preset', 'picture']);

    const jpegName = variantName(portrait.slug, scale, 'jpg');
    encode(sourcePath, path.join(OUTPUT_DIR, jpegName), filter,
      ['-c:v', 'mjpeg', '-q:v', JPEG_QUALITY, '-huffman', 'optimal']);

    written.push(webpName, jpegName);
  });
  return written;
}

function kilobytes(fileName) {
  return Math.round(fs.statSync(path.join(OUTPUT_DIR, fileName)).size / 1024) + 'kB';
}

function main() {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  PUBLISHED_PORTRAITS.forEach(function (portrait) {
    const written = buildPortrait(portrait);
    console.log('built ' + portrait.slug + '  ' +
      written.map(function (f) { return f.slice(portrait.slug.length) + ' ' + kilobytes(f); }).join('  '));
  });
}

main();
