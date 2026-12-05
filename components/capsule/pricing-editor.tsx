'use client';
import { useEffect, useState } from 'react';
import { usePricing } from '../pricing-provider';
import { validPricing } from '@/lib/pricing';
import Price from '../ui/price';
export default function PricingEditor() {
  const { pricing, configured, refresh } = usePricing();
  const [price, setPrice] = useState(String(pricing.price));
  const [anchor, setAnchor] = useState(String(pricing.anchorPrice ?? ''));
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  useEffect(() => {
    setPrice(String(pricing.price));
    setAnchor(String(pricing.anchorPrice ?? ''));
  }, [pricing]);
  const draft = { price: Number(price), anchorPrice: anchor === '' ? null : Number(anchor) };
  return (
    <form
      className="pricing-editor rounded-2xl border border-[#E4E4E7] bg-white p-5 space-y-4"
      onSubmit={async (event) => {
        event.preventDefault();
        if (busy) return;
        if (!validPricing(draft)) {
          setMessage('Periksa harga jual dan harga acuan.');
          return;
        }
        setBusy(true);
        setMessage('');
        try {
          const response = await fetch('/api/pricing', {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(draft),
          });
          const data = await response.json();
          if (!response.ok) throw new Error(data.error);
          await refresh();
          setMessage('Harga tersimpan. Nominal pesanan lama tetap sama.');
        } catch (error) {
          setMessage(error instanceof Error ? error.message : 'Gagal menyimpan harga.');
        } finally {
          setBusy(false);
        }
      }}
    >
      <div>
        <h2 className="font-bold">Harga & promo kapsul</h2>
        <p className="text-xs text-zinc-500 mt-1">
          Harga acuan ditampilkan dengan coretan. Persentase OFF dihitung otomatis.
        </p>
        <p className="text-xs text-zinc-500 mt-1">
          Berlaku untuk pesanan baru. Jika QRIS mengunci nominal, sesuaikan gambar QRIS dengan harga
          jual.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="text-sm">
          Harga jual (Rp)
          <input
            required
            type="number"
            min="1"
            max="100000000"
            step="1"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="pricing-input"
          />
        </label>
        <label className="text-sm">
          Harga acuan / coret (Rp)
          <input
            type="number"
            min={draft.price || 1}
            max="100000000"
            step="1"
            value={anchor}
            onChange={(e) => setAnchor(e.target.value)}
            className="pricing-input"
          />
          <span className="text-xs text-zinc-500">Kosongkan untuk menyembunyikan promo.</span>
        </label>
      </div>
      {validPricing(draft) && <Price value={draft} />}
      {!configured && (
        <p className="text-xs">
          Pengaturan harga belum tersedia. Jalankan migrasi database sebelum menyimpan.
        </p>
      )}
      <div>
        <button type="submit" disabled={busy} className="site-cta">
          {busy ? 'Menyimpan…' : 'Simpan harga'}
        </button>
      </div>
      <p role="status" className="text-sm">
        {message}
      </p>
    </form>
  );
}
