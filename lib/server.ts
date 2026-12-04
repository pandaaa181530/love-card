import 'server-only';
import { createClient } from '@supabase/supabase-js';
import { createHash } from 'node:crypto';
import { createClient as sessionClient } from '@/utils/supabase/server';

export function database() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error('Supabase belum dikonfigurasi.');
  return createClient(url, key, { auth: { persistSession: false } });
}

export async function requireAdmin(request: Request) {
  const token = request.headers.get('authorization')?.replace(/^Bearer /, '');
  if (!process.env.ADMIN_EMAIL) throw new Error('Unauthorized');
  const client = await sessionClient();
  const { data, error } = token ? await client.auth.getUser(token) : await client.auth.getUser();
  if (error || data.user?.email?.toLowerCase() !== process.env.ADMIN_EMAIL.toLowerCase())
    throw new Error('Unauthorized');
}

export function assetUrl(url: string) {
  if (!url) return '';
  const cloud = process.env.CLOUDINARY_CLOUD_NAME;
  const secret = process.env.CLOUDINARY_API_SECRET;
  const prefix = `https://res.cloudinary.com/${cloud}/`;
  if (!secret || !url.startsWith(prefix)) throw new Error('Aset tidak valid.');
  const parts = url.slice(prefix.length).split('/authenticated/');
  if (parts.length !== 2) throw new Error('Aset tidak valid.');
  const sign = createHash('sha1').update(`${parts[1]}${secret}`).digest('base64url').slice(0, 8);
  return `${prefix}${parts[0]}/authenticated/s--${sign}--/${parts[1]}`;
}
