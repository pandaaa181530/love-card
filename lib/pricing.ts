export interface Pricing {
  price: number;
  anchorPrice: number | null;
}
export const DEFAULT_PRICING: Pricing = { price: 49000, anchorPrice: 199000 };
export function validPricing(value: unknown): value is Pricing {
  if (!value || typeof value !== 'object') return false;
  const { price, anchorPrice } = value as Pricing;
  return (
    Number.isSafeInteger(price) &&
    price > 0 &&
    price <= 100000000 &&
    (anchorPrice === null ||
      (Number.isSafeInteger(anchorPrice) && anchorPrice >= price && anchorPrice <= 100000000))
  );
}
export function discountPercent({ price, anchorPrice }: Pricing) {
  return anchorPrice && anchorPrice > price
    ? Math.min(99, Math.round((1 - price / anchorPrice) * 100))
    : 0;
}
export function formatIDR(amount: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}
