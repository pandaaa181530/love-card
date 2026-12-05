'use client';
import { usePricing } from '../pricing-provider';
import { discountPercent, formatIDR, type Pricing } from '@/lib/pricing';
export default function Price({ value }: { value?: Pricing }) {
  const { pricing } = usePricing();
  const current = value || pricing;
  const discount = discountPercent(current);
  return (
    <span className="price-display">
      {current.anchorPrice !== null && current.anchorPrice > current.price && (
        <del aria-label="Harga acuan">{formatIDR(current.anchorPrice)}</del>
      )}
      <strong aria-label="Harga jual">{formatIDR(current.price)}</strong>
      {discount > 0 && <span className="discount-badge">{discount}% OFF</span>}
    </span>
  );
}
