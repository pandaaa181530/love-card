import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const port = 3179;
const server = spawn(
  process.execPath,
  [require.resolve('next/dist/bin/next'), 'start', '-p', String(port)],
  { stdio: 'pipe' },
);
try {
  await new Promise((resolve, reject) => {
    const timeout = setTimeout(() => reject(new Error('Server startup timeout')), 15000);
    server.stdout.on('data', (chunk) => {
      if (chunk.toString().includes('Ready')) {
        clearTimeout(timeout);
        resolve();
      }
    });
    server.on('exit', (code) => {
      clearTimeout(timeout);
      reject(new Error(`Server exited: ${code}`));
    });
  });
  for (const path of ['/', '/orders', '/orders?theme=sahabat', '/admin']) {
    const result = await fetch(`http://127.0.0.1:${port}${path}`);
    assert.equal(result.status, 200, path);
    const html = await result.text();
    assert.ok(!html.includes('admin123'), 'No demo credential in rendered HTML');
    assert.ok(!html.includes('Auto-Isi'), 'No demo bypass');
    assert.ok(!/href="\/admin(?:["/?#])/.test(html), 'No public admin link');
    if (path === '/') {
      assert.ok(html.includes('href="/demo/kapsul"'), 'Demo navigation opens the full capsule');
      assert.ok(html.includes('Buka Amplop 3D'), 'Landing reference envelope demo exists');
      assert.ok(
        html.includes('Warm Amber') && html.includes('Soft Rose'),
        'Both reference themes exist',
      );
    }
    if (path === '/' || path === '/orders') {
      const scripts = [...html.matchAll(/<script[^>]*\bsrc="([^"]+)"/g)].map((match) => match[1]);
      const source = (
        await Promise.all(
          scripts.map(async (src) =>
            (await fetch(new URL(src, `http://127.0.0.1:${port}`))).text(),
          ),
        )
      ).join('\n');
      assert.ok(
        !source.includes('Verifikasi Mutasi'),
        'Public route does not load dashboard view code',
      );
    }
    if (path === '/orders?theme=sahabat')
      assert.ok(
        html.includes('K-Pop Pink — Edisi Sahabat') && html.includes('role="combobox"'),
        'Friend theme preselected in custom select',
      );
  }
  for (const theme of ['pasangan', 'sahabat']) {
    const result = await fetch(`http://127.0.0.1:${port}/demo/kapsul?theme=${theme}`);
    assert.equal(result.status, 200, 'Demo works without a database');
    const html = await result.text();
    assert.ok(
      html.includes('Kapsul demo') && html.includes('1234'),
      'Demo is labelled with its PIN',
    );
    assert.ok(html.includes(theme === 'sahabat' ? 'Sahabatmu' : 'Orang Tersayang'));
    assert.ok(!html.includes('Tautan kapsul'), 'Demo uses the recipient interface');
    assert.ok(!html.includes('Informasi demo'), 'No separate demo information bar');
    assert.ok(html.includes('PIN demo:'), 'Demo PIN is shown inside the safe');
  }
  const legacy = await fetch(`http://127.0.0.1:${port}/order?theme=sahabat`, {
    redirect: 'manual',
  });
  assert.equal(legacy.status, 307);
  assert.equal(legacy.headers.get('location'), '/orders?theme=sahabat');
  const reserved = await fetch(`http://127.0.0.1:${port}/api/orders?slug=orders`);
  assert.deepEqual(
    await reserved.json(),
    { available: false },
    'Orders route cannot become a customer slug',
  );
  const denied = await fetch(`http://127.0.0.1:${port}/api/orders`);
  assert.equal(denied.status, 401, 'Anonymous admin access denied');
  const deniedWrite = await fetch(`http://127.0.0.1:${port}/api/orders`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action: 'publish', id: 'anything' }),
  });
  assert.equal(deniedWrite.status, 401, 'Anonymous publication denied');
  const deniedPricing = await fetch(`http://127.0.0.1:${port}/api/pricing`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ price: 1, anchorPrice: 199000 }),
  });
  assert.equal(deniedPricing.status, 401, 'Anonymous price change denied');
  console.log(
    'PASS: landing, order theme, legacy redirect, hidden admin navigation and API protection',
  );
} finally {
  server.kill();
}
