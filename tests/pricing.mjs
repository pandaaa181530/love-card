import assert from 'node:assert/strict';
import { DEFAULT_PRICING, discountPercent, formatIDR, validPricing } from '../lib/pricing.ts';
assert.equal(discountPercent(DEFAULT_PRICING), 75);
assert.equal(discountPercent({ price: 1, anchorPrice: 100000000 }), 99);
assert.equal(discountPercent({ price: 49000, anchorPrice: 49000 }), 0);
assert.equal(discountPercent({ price: 49000, anchorPrice: null }), 0);
assert.equal(discountPercent({ price: 50000, anchorPrice: 100000 }), 50);
assert.equal(validPricing({ price: 49000, anchorPrice: 199000 }), true);
assert.equal(validPricing({ price: 49000, anchorPrice: null }), true);
for (const value of [
  null,
  {},
  { price: '49000', anchorPrice: 199000 },
  { price: 0, anchorPrice: 199000 },
  { price: -1, anchorPrice: null },
  { price: 49.5, anchorPrice: 199000 },
  { price: 49000, anchorPrice: 20000 },
  { price: 49000, anchorPrice: Infinity },
  { price: 100000001, anchorPrice: null },
])
  assert.equal(validPricing(value), false);
assert.match(formatIDR(49000), /49\.000/);
console.log('PASS: pricing validation, discount calculation, rounding and IDR formatting');
