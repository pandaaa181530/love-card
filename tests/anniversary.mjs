import assert from 'node:assert/strict';
import { countdown, validAnniversary, POLAROID_TEMPLATES } from '../lib/anniversary.ts';

const now = Date.parse('2026-12-07T00:00:00Z');
assert.deepEqual(countdown('2026-12-08T01:02:03Z', now), {
  locked: true,
  days: 1,
  hours: 1,
  minutes: 2,
  seconds: 3,
});
for (const date of [undefined, '', 'invalid', '2026-12-06T00:00:00Z', '2026-12-07T00:00:00Z']) {
  assert.deepEqual(countdown(date, now), {
    locked: false,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
}
assert.equal(countdown('2026-12-07T08:00:01+08:00', now).seconds, 1);
assert.equal(validAnniversary({}), true, 'Existing cards need no new fields');
for (const template of Object.keys(POLAROID_TEMPLATES)) {
  assert.equal(
    validAnniversary({
      unlockAt: '2026-12-25T00:00:00+08:00',
      polaroidTemplate: template,
      polaroidPhotos: ['', '', ''],
      polaroidCaption: 'Kenangan',
      polaroidBackNote: 'Pesan rahasia',
    }),
    true,
  );
}
for (const invalid of [
  { unlockAt: '2026-12-25T00:00' },
  { unlockAt: 'invalid' },
  { unlockAt: 123 },
  { polaroidTemplate: '__proto__' },
  { polaroidTemplate: 'unknown' },
  { polaroidCaption: 'a'.repeat(161) },
  { polaroidBackNote: 'a'.repeat(2001) },
  { polaroidPhotos: ['', '', '', ''] },
  { polaroidPhotos: ['https://example.com/unverified.jpg'] },
  { polaroidPhotos: ['data:image/png;base64,unverified'] },
  { polaroidPhotos: 'not-an-array' },
])
  assert.equal(validAnniversary(invalid), false, JSON.stringify(invalid));
console.log(
  'PASS: anniversary countdown boundaries, timezone conversion, legacy cards, templates, field limits and rejection of unverified photo URLs.',
);
