'use client';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { DEFAULT_PRICING, validPricing, type Pricing } from '@/lib/pricing';
const PricingContext = createContext({
  pricing: DEFAULT_PRICING,
  configured: false,
  refresh: async () => {},
});
export function PricingProvider({ children }: { children: React.ReactNode }) {
  const [pricing, setPricing] = useState<Pricing>(DEFAULT_PRICING);
  const [configured, setConfigured] = useState(false);
  const refresh = useCallback(async () => {
    try {
      const response = await fetch('/api/pricing', { cache: 'no-store' });
      const data = await response.json();
      const available = data.configured === true;
      if (!response.ok || !validPricing(data)) throw new Error('Invalid pricing');
      setPricing({ price: data.price, anchorPrice: data.anchorPrice });
      setConfigured(available);
    } catch {
      setConfigured(false);
    }
  }, []);
  useEffect(() => {
    void refresh();
    window.addEventListener('focus', refresh);
    return () => window.removeEventListener('focus', refresh);
  }, [refresh]);
  const value = useMemo(() => ({ pricing, configured, refresh }), [pricing, configured, refresh]);
  return <PricingContext.Provider value={value}>{children}</PricingContext.Provider>;
}
export const usePricing = () => useContext(PricingContext);
