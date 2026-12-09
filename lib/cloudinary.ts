import 'server-only';
import { createHash } from 'node:crypto';

export async function verifiedAsset(asset: any, kind: 'receipt' | 'audio' | 'photo') {
  const image = kind !== 'audio';
  const folder = kind === 'receipt' ? 'receipts' : kind === 'photo' ? 'photos' : 'audio';
  const secret = process.env.CLOUDINARY_API_SECRET;
  const key = process.env.CLOUDINARY_API_KEY;
  const cloud = process.env.CLOUDINARY_CLOUD_NAME;
  if (
    !secret ||
    !key ||
    !cloud ||
    !asset ||
    typeof asset.public_id !== 'string' ||
    !asset.public_id.startsWith(`kapsul/${folder}/`)
  )
    throw new Error('Upload tidak valid.');
  const expected = createHash('sha1')
    .update(`public_id=${asset.public_id}&version=${asset.version}${secret}`)
    .digest('hex');
  if (asset.signature !== expected) throw new Error('Signature upload tidak valid.');
  const resource = image ? 'image' : 'video';
  // Read authoritative metadata; upload response fields from the browser are not trusted.
  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${cloud}/resources/${resource}/authenticated/${encodeURIComponent(asset.public_id)}`,
    {
      headers: { Authorization: `Basic ${Buffer.from(`${key}:${secret}`).toString('base64')}` },
      cache: 'no-store',
    },
  );
  if (!response.ok) throw new Error('Aset belum dapat diverifikasi.');
  const actual = await response.json();
  if (
    !actual.bytes ||
    actual.bytes > (image ? 5 : 20) * 1024 * 1024 ||
    !(image ? ['png', 'jpg'].includes(actual.format) : actual.format === 'mp3')
  )
    throw new Error('Format atau ukuran aset tidak valid.');
  return `https://res.cloudinary.com/${cloud}/${resource}/authenticated/v${actual.version}/${actual.public_id}.${actual.format}`;
}
