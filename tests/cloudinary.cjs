const assert = require('node:assert/strict');
const fs = require('node:fs');
const { createHash } = require('node:crypto');
const Module = require('node:module');
const swc = require('next/dist/build/swc');

(async () => {
  await swc.loadBindings();
  const originalLoad = Module._load;
  Module._load = function (name, ...args) {
    return name === 'server-only' ? {} : originalLoad.call(this, name, ...args);
  };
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
  const { verifiedAsset } = require('../lib/cloudinary.ts');
  process.env.CLOUDINARY_API_SECRET = 'test-secret';
  process.env.CLOUDINARY_API_KEY = 'test-key';
  process.env.CLOUDINARY_CLOUD_NAME = 'test-cloud';
  let metadata;
  global.fetch = async () => ({ ok: true, json: async () => metadata });
  const asset = (folder) => {
    const public_id = `kapsul/${folder}/test`;
    return {
      public_id,
      version: 1,
      signature: createHash('sha1')
        .update(`public_id=${public_id}&version=1test-secret`)
        .digest('hex'),
    };
  };
  for (const [kind, folder, format, resource] of [
    ['photo', 'photos', 'jpg', 'image'],
    ['receipt', 'receipts', 'png', 'image'],
    ['audio', 'audio', 'mp3', 'video'],
  ]) {
    const proof = asset(folder);
    metadata = { bytes: 100, format, public_id: proof.public_id, version: 1 };
    assert.equal(
      await verifiedAsset(proof, kind),
      `https://res.cloudinary.com/test-cloud/${resource}/authenticated/v1/${proof.public_id}.${format}`,
    );
    await assert.rejects(verifiedAsset({ ...proof, signature: 'wrong' }, kind), /Signature/);
    metadata = { ...metadata, bytes: 21 * 1024 * 1024 };
    await assert.rejects(verifiedAsset(proof, kind), /Format atau ukuran/);
  }
  await assert.rejects(verifiedAsset(asset('receipts'), 'photo'), /Upload tidak valid/);
  await assert.rejects(verifiedAsset(asset('photos'), 'audio'), /Upload tidak valid/);
  metadata = { bytes: 100, format: 'svg', public_id: 'kapsul/photos/test', version: 1 };
  await assert.rejects(verifiedAsset(asset('photos'), 'photo'), /Format atau ukuran/);
  metadata = { ...metadata, format: 'jpg', bytes: 6 * 1024 * 1024 };
  await assert.rejects(verifiedAsset(asset('photos'), 'photo'), /Format atau ukuran/);
  let stored;
  const db = {
    rpc: async () => ({ data: true }),
    from: (table) => {
      const query = {
        select: () => query,
        eq: () => query,
        insert: (row) => {
          stored = row;
          return query;
        },
        single: async () => ({
          data:
            table === 'pricing_settings'
              ? { price: 49000, anchor_price: 199000 }
              : { order_code: 'TEST-001' },
        }),
        maybeSingle: async () => ({ data: stored }),
      };
      return query;
    },
  };
  Module._load = function (name, ...args) {
    if (name === '@/lib/server')
      return {
        database: () => db,
        assetUrl: (url) => `signed:${url}`,
        requireAdmin: async () => {},
      };
    if (name.startsWith('@/lib/')) return require(`../lib/${name.slice(6)}.ts`);
    return name === 'server-only' ? {} : originalLoad.call(this, name, ...args);
  };
  const { POST } = require('../app/api/orders/route.ts');
  process.env.NEXT_PUBLIC_QRIS_IMAGE_URL = 'https://example.com/qris.png';
  global.fetch = async (url) => {
    const public_id = decodeURIComponent(String(url).split('/authenticated/')[1]);
    return { ok: true, json: async () => ({ public_id, bytes: 100, format: 'jpg', version: 1 }) };
  };
  const cards = Object.fromEntries(
    ['kangen', 'capek', 'lapar', 'malam', 'debat', 'special'].map((key) => [
      key,
      { tag: key, title: 'Judul', body: 'Isi' },
    ]),
  );
  cards.special = {
    ...cards.special,
    unlockAt: '2027-01-01T00:00:00+08:00',
    polaroidTemplate: 'midnight-star',
    polaroidCaption: 'Kenangan',
    polaroidBackNote: 'Rahasia',
    polaroidPhotos: [],
  };
  const payload = {
    slug: 'test-kapsul',
    pin: '1234',
    waNumber: '6281234567890',
    theme: 'pasangan',
    recipientName: 'Penerima',
    senderName: 'Pengirim',
    payerName: 'Pembeli',
    songTitle: 'Lagu',
    quotedPrice: 49000,
    cards,
  };
  const submit = async (order) => {
    const form = new FormData();
    form.set('order', JSON.stringify(order));
    form.set('receipt', JSON.stringify(asset('receipts')));
    form.set('photos', JSON.stringify([asset('photos'), null, asset('photos')]));
    return POST(new Request('http://localhost/api/orders', { method: 'POST', body: form }));
  };
  assert.equal((await submit(payload)).status, 201);
  assert.equal(stored.cards.special.polaroidTemplate, 'midnight-star');
  assert.equal(stored.cards.special.unlockAt, '2027-01-01T00:00:00+08:00');
  assert.equal(stored.cards.special.polaroidBackNote, 'Rahasia');
  assert.equal(stored.cards.special.polaroidPhotos.length, 3);
  assert.equal(stored.cards.special.polaroidPhotos[1], '');
  assert.ok(stored.cards.special.polaroidPhotos[0].includes('/image/authenticated/'));
  const unlock = await POST(
    new Request('http://localhost/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ slug: 'test-kapsul', pin: '1234' }),
    }),
  );
  const opened = (await unlock.json()).order;
  assert.ok(opened.cards.special.polaroidPhotos[0].startsWith('signed:'));
  assert.equal(opened.cards.special.polaroidPhotos[1], '');
  assert.equal(opened.pin, '');
  cards.special.polaroidPhotos = ['https://example.com/unverified.jpg'];
  assert.equal((await submit(payload)).status, 400);
  console.log(
    'PASS: order API stores anniversary fields and verified photo slots, signs recipient URLs, and rejects unverified URLs (mocked database/Cloudinary).',
  );
  console.log(
    'PASS: verified photo, receipt and audio metadata; rejects wrong signatures, asset folders, formats and size limits (mocked Cloudinary).',
  );
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
