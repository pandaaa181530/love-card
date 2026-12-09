const assert = require('node:assert/strict');
const fs = require('node:fs');
const swc = require('next/dist/build/swc');

(async () => {
  await swc.loadBindings();
  require.extensions['.ts'] = (mod, filename) => {
    mod._compile(
      swc.transformSync(fs.readFileSync(filename, 'utf8'), {
        filename,
        jsc: { parser: { syntax: 'typescript' }, target: 'es2020' },
        module: { type: 'commonjs' },
      }).code,
      filename,
    );
  };
  const { compressPhoto, PHOTO_LIMIT } = require('../lib/compress-photo.ts');
  let sizes = [],
    attempts = [],
    failDecode = false,
    revoked = 0;
  global.Image = class {
    naturalWidth = 4000;
    naturalHeight = 3000;
    async decode() {
      if (failDecode) throw new Error('Invalid image');
    }
  };
  URL.createObjectURL = () => 'blob:test';
  URL.revokeObjectURL = () => revoked++;
  global.document = {
    createElement: () => {
      const canvas = {
        width: 0,
        height: 0,
        getContext: () => ({ fillRect() {}, drawImage() {} }),
        toBlob: (callback, type, quality) => {
          attempts.push({ width: canvas.width, height: canvas.height, type, quality });
          callback(new Blob([new Uint8Array(sizes.shift())], { type }));
        },
      };
      return canvas;
    },
  };
  const small = new File(['photo'], 'small.png', { type: 'image/png' });
  assert.equal(await compressPhoto(small), small, 'Small files remain unchanged');
  const large = new File([new Uint8Array(PHOTO_LIMIT + 100)], 'holiday.png', {
    type: 'image/png',
    lastModified: 123,
  });
  sizes = [PHOTO_LIMIT + 1, 2 * 1024 * 1024];
  const compressed = await compressPhoto(large);
  assert.ok(compressed.size < PHOTO_LIMIT);
  assert.equal(compressed.type, 'image/jpeg');
  assert.equal(compressed.name, 'holiday.jpg');
  assert.equal(compressed.lastModified, 123);
  assert.equal(attempts[0].width, 2560);
  assert.equal(attempts[0].height, 1920);
  assert.ok(attempts[1].width < attempts[0].width);
  assert.ok(attempts[1].quality < attempts[0].quality);
  assert.equal(revoked, 1);
  await assert.rejects(
    compressPhoto(new File(['bad'], 'bad.webp', { type: 'image/webp' })),
    /PNG\/JPEG/,
  );
  await assert.rejects(compressPhoto(new File([], 'empty.jpg', { type: 'image/jpeg' })), /valid/);
  failDecode = true;
  await assert.rejects(compressPhoto(large), /belum dapat dibaca/);
  assert.equal(revoked, 2, 'Object URL released when decoding fails');
  failDecode = false;
  sizes = Array(6).fill(PHOTO_LIMIT + 1);
  attempts = [];
  await assert.rejects(compressPhoto(large), /di bawah 5 MB/);
  assert.equal(attempts.length, 6, 'Compression has a bounded retry count');
  assert.equal(revoked, 3, 'Object URL released when compression fails');
  console.log(
    'PASS: small photos untouched, oversized photos resized/re-encoded below 5 MB, aspect ratio, filename, bounded retries, invalid input, and resource cleanup (mocked canvas).',
  );
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
