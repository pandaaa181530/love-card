'use client';
import Select from '../ui/select';
import AnniversaryConfig from './anniversary-config';
import Price from '../ui/price';
import { usePricing } from '../pricing-provider';
import { formatIDR } from '@/lib/pricing';
import { ThemeMode, CARD_KEYS, CARD_LABELS, CARD_SHORT_TABS } from './model';

import type { CapsuleController } from './use-capsule-controller';
type Props = Pick<
  CapsuleController,
  | 'handlePolaroidPhotoUpload'
  | 'processingPhotos'
  | 'resetDraftCards'
  | 'step'
  | 'confirmation'
  | 'setConfirmationCopied'
  | 'showToast'
  | 'confirmationCopied'
  | 'setDraftCards'
  | 'formTheme'
  | 'handleOrderSubmit'
  | 'setFormSlug'
  | 'setFormRecipient'
  | 'setFormSender'
  | 'setFormPin'
  | 'setFormWa'
  | 'setFormPayer'
  | 'setFormTheme'
  | 'formSlug'
  | 'formRecipient'
  | 'formSender'
  | 'formPin'
  | 'formWa'
  | 'formSong'
  | 'setFormSong'
  | 'setSongFile'
  | 'activeCardTab'
  | 'setActiveCardTab'
  | 'draftCards'
  | 'formPayer'
  | 'handleReceiptUpload'
  | 'draftReceipt'
  | 'busy'
>;
export default function OrderForm({
  handlePolaroidPhotoUpload,
  processingPhotos,
  resetDraftCards,
  step,
  confirmation,
  setConfirmationCopied,
  showToast,
  confirmationCopied,
  setDraftCards,
  formTheme,
  handleOrderSubmit,
  setFormSlug,
  setFormRecipient,
  setFormSender,
  setFormPin,
  setFormWa,
  setFormPayer,
  setFormTheme,
  formSlug,
  formRecipient,
  formSender,
  formPin,
  formWa,
  formSong,
  setFormSong,
  setSongFile,
  activeCardTab,
  setActiveCardTab,
  draftCards,
  formPayer,
  handleReceiptUpload,
  draftReceipt,
  busy,
}: Props) {
  const { pricing, configured } = usePricing();
  return (
    <>
      {step === 'form' && (
        <section className="max-w-2xl mx-auto space-y-6">
          {confirmation && (
            <div className="order-confirmation" role="status">
              <h2 className="text-xl font-bold">Pesananmu sudah diterima</h2>
              <p>
                Operator akan memeriksa pembayaran dan mengaktifkan kapsul. Tautan belum dapat
                dibuka sampai dipublikasikan.
              </p>
              <dl>
                <dt>Kode pesanan</dt>
                <dd>{confirmation.code}</dd>
                <dt>Tautan kapsul</dt>
                <dd>/{confirmation.slug}</dd>
                <dt>PIN rahasia</dt>
                <dd>{confirmation.pin}</dd>
              </dl>
              <button
                type="button"
                className="site-cta"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(
                      `Halo Admin, mohon periksa pesanan ${confirmation.code}.\nLink: ${window.location.origin}/${confirmation.slug}\nPIN: ${confirmation.pin}\nBukti pembayaran sudah saya unggah.`,
                    );
                    setConfirmationCopied(true);
                  } catch {
                    showToast('Tidak dapat menyalin. Salin detail pesanan secara manual.');
                  }
                }}
              >
                {confirmationCopied
                  ? 'Pesan konfirmasi disalin'
                  : 'Salin pesan untuk WhatsApp Admin'}
              </button>
              <p className="text-xs">Simpan kode dan PIN ini untuk serah terima kapsul.</p>
            </div>
          )}
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="text-xs font-mono text-zinc-400">kapsul.id/orders</span>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-900 mt-0.5">
                Pesan Kapsul Digital
              </h1>
              <p className="text-xs text-[#71717A] mt-1">
                Isi detail kapsul, atur isi 6 kartu surat, lalu unggah bukti bayar QRIS.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                resetDraftCards();
                showToast('Template kartu direset.');
              }}
              className="px-3.5 py-2 rounded-xl bg-white hover:bg-zinc-50 border border-[#E4E4E7] text-xs font-medium text-zinc-700 active:scale-[0.985] cursor-pointer"
            >
              Reset kartu
            </button>
          </div>

          <form
            onSubmit={handleOrderSubmit}
            className="bg-white border border-[#E4E4E7] rounded-2xl p-6 sm:p-7 shadow-2xs space-y-7"
          >
            <button
              type="button"
              className="text-link"
              onClick={() => {
                setFormSlug('untuk-sahabatku');
                setFormRecipient('Nadia');
                setFormSender('Rani');
                setFormPin('1234');
                setFormWa('6281234567890');
                setFormPayer('Rani');
                resetDraftCards();
                showToast('Contoh terisi. Ganti identitas dan PIN sebelum mengirim.');
              }}
            >
              Isi contoh untuk mencoba form
            </button>
            {/* 01. Identitas & URL */}
            <div className="space-y-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                01. Identitas & Tautan Kapsul
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                    Tema Karakter
                  </label>
                  <Select
                    label="Tema Karakter"
                    value={formTheme}
                    onChange={(value) => setFormTheme(value as ThemeMode)}
                    options={[
                      { value: 'pasangan', label: '🦖 Dino Kuning — Edisi Pasangan' },
                      { value: 'sahabat', label: '🎤 K-Pop Pink — Edisi Sahabat' },
                    ]}
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                    Request URL (Slug)
                  </label>
                  <div className="input-group flex items-center rounded-xl bg-[#FAFAF9] border border-[#E4E4E7] overflow-hidden">
                    <span className="pl-3.5 pr-1 text-xs font-mono text-zinc-400">kapsul.id/</span>
                    <input
                      type="text"
                      required
                      value={formSlug}
                      onChange={(e) => setFormSlug(e.target.value)}
                      placeholder="untuk-nadia"
                      className="w-full bg-transparent pr-3.5 py-2.5 text-sm font-mono text-zinc-900 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                    Panggilan Penerima
                  </label>
                  <input
                    type="text"
                    required
                    value={formRecipient}
                    onChange={(e) => setFormRecipient(e.target.value)}
                    placeholder="Nadia"
                    className="w-full rounded-xl bg-[#FAFAF9] border border-[#E4E4E7] focus:outline-none px-3.5 py-2.5 text-sm text-zinc-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                    Nama Pengirim
                  </label>
                  <input
                    type="text"
                    required
                    value={formSender}
                    onChange={(e) => setFormSender(e.target.value)}
                    placeholder="Reza"
                    className="w-full rounded-xl bg-[#FAFAF9] border border-[#E4E4E7] focus:outline-none px-3.5 py-2.5 text-sm text-zinc-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                    PIN Rahasia (4 Digit)
                  </label>
                  <input
                    type="text"
                    maxLength={4}
                    pattern="\d{4}"
                    required
                    value={formPin}
                    onChange={(e) => setFormPin(e.target.value)}
                    placeholder="1402"
                    className="w-full rounded-xl bg-[#FAFAF9] border border-[#E4E4E7] focus:outline-none px-3.5 py-2.5 text-sm font-mono text-zinc-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                    Nomor WhatsApp Penerima Kupon
                  </label>
                  <input
                    type="tel"
                    required
                    value={formWa}
                    onChange={(e) => setFormWa(e.target.value)}
                    placeholder="6281234567890"
                    className="w-full rounded-xl bg-[#FAFAF9] border border-[#E4E4E7] focus:outline-none px-3.5 py-2.5 text-sm font-mono text-zinc-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-zinc-700 mb-1.5">
                    Lagu Latar
                  </label>
                  <Select
                    label="Lagu Latar"
                    value={formSong}
                    onChange={setFormSong}
                    options={[
                      {
                        value: 'Nadhif Basalamah — Bergema Sampai Selamanya',
                        label: 'Nadhif Basalamah — Bergema Sampai Selamanya',
                      },
                    ]}
                  />
                  <label className="block text-xs font-medium mt-3">
                    Upload lagu default kapsul (MP3, maksimal 20 MB)
                    <input
                      type="file"
                      accept="audio/mpeg,.mp3"
                      className="block mt-2 w-full"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file && (file.type !== 'audio/mpeg' || file.size > 20 * 1024 * 1024)) {
                          showToast('Pilih MP3 maksimal 20 MB.');
                          e.target.value = '';
                          return;
                        }
                        setSongFile(file || null);
                      }}
                    />
                  </label>
                </div>
              </div>
            </div>

            <hr className="border-[#E4E4E7]" />

            {/* 02. Custom Wording 6 Kartu */}
            <div className="space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  02. Custom Wording 6 Kartu
                </span>
                <button
                  type="button"
                  onClick={() => {
                    resetDraftCards();
                    showToast('Template 6 kartu dikembalikan');
                  }}
                  className="text-xs font-medium text-zinc-500 hover:text-zinc-900 cursor-pointer"
                >
                  Reset template
                </button>
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                {CARD_KEYS.map((k) => {
                  const active = activeCardTab === k;
                  return (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setActiveCardTab(k)}
                      className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium border cursor-pointer ${
                        active
                          ? 'border-zinc-900 bg-zinc-900 text-white font-semibold'
                          : 'border-[#E4E4E7] bg-white text-zinc-600 hover:text-zinc-900'
                      }`}
                    >
                      {CARD_SHORT_TABS[k]}
                    </button>
                  );
                })}
              </div>

              <div className="bg-[#FAFAF9] border border-[#E4E4E7] rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-zinc-800">
                    {CARD_LABELS[activeCardTab]}
                  </span>
                  <span className="text-[11px] font-mono text-zinc-400">cards.{activeCardTab}</span>
                </div>
                <input
                  type="text"
                  value={draftCards[activeCardTab].title}
                  onChange={(e) =>
                    setDraftCards((prev) => ({
                      ...prev,
                      [activeCardTab]: {
                        ...prev[activeCardTab],
                        title: e.target.value,
                      },
                    }))
                  }
                  placeholder="Judul kartu..."
                  className="w-full rounded-lg bg-white border border-[#E4E4E7] focus:border-zinc-900 focus:outline-none px-3 py-2 text-sm font-medium text-zinc-900"
                />
                <textarea
                  rows={3}
                  value={draftCards[activeCardTab].body}
                  onChange={(e) =>
                    setDraftCards((prev) => ({
                      ...prev,
                      [activeCardTab]: {
                        ...prev[activeCardTab],
                        body: e.target.value,
                      },
                    }))
                  }
                  placeholder="Isi surat untuk penerima..."
                  className="w-full rounded-lg bg-white border border-[#E4E4E7] focus:border-zinc-900 focus:outline-none p-3 font-serif text-sm text-zinc-800 leading-relaxed resize-none"
                />
                {activeCardTab === 'special' && (
                  <AnniversaryConfig
                    card={draftCards.special}
                    processing={processingPhotos}
                    onPhoto={handlePolaroidPhotoUpload}
                    onChange={(patch) =>
                      setDraftCards((prev) => ({ ...prev, special: { ...prev.special, ...patch } }))
                    }
                  />
                )}
              </div>
            </div>

            <hr className="border-[#E4E4E7]" />

            {/* 03. Pembayaran QRIS & Upload Bukti */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  03. Pembayaran QRIS
                </span>
                <Price />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center bg-[#FAFAF9] border border-[#E4E4E7] rounded-xl p-4">
                <div className="sm:col-span-4 bg-white border border-[#E4E4E7] rounded-xl p-3 text-center">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                    Scan QRIS
                  </div>
                  {process.env.NEXT_PUBLIC_QRIS_IMAGE_URL ? (
                    <img
                      src={process.env.NEXT_PUBLIC_QRIS_IMAGE_URL}
                      width={180}
                      height={180}
                      alt={`QRIS pembayaran Kapsul Digital ${formatIDR(pricing.price)}`}
                    />
                  ) : (
                    <p className="my-4 text-sm">
                      Pembayaran belum tersedia. QRIS bisnis sedang disiapkan.
                    </p>
                  )}
                  <svg aria-hidden="true" viewBox="0 0 120 120" className="hidden" fill="#18181B">
                    <rect
                      x="8"
                      y="8"
                      width="30"
                      height="30"
                      rx="3"
                      fill="none"
                      stroke="#18181B"
                      strokeWidth="6"
                    />
                    <rect x="16" y="16" width="14" height="14" rx="1" />
                    <rect
                      x="82"
                      y="8"
                      width="30"
                      height="30"
                      rx="3"
                      fill="none"
                      stroke="#18181B"
                      strokeWidth="6"
                    />
                    <rect x="90" y="16" width="14" height="14" rx="1" />
                    <rect
                      x="8"
                      y="82"
                      width="30"
                      height="30"
                      rx="3"
                      fill="none"
                      stroke="#18181B"
                      strokeWidth="6"
                    />
                    <rect x="16" y="90" width="14" height="14" rx="1" />
                    <rect x="48" y="10" width="8" height="8" />
                    <rect x="64" y="10" width="8" height="16" />
                    <rect x="56" y="48" width="12" height="12" rx="2" />
                    <rect x="76" y="48" width="14" height="8" />
                    <rect x="98" y="48" width="14" height="14" />
                    <rect x="48" y="68" width="8" height="14" />
                    <rect x="66" y="68" width="16" height="8" />
                    <rect x="90" y="70" width="12" height="12" />
                    <rect x="48" y="90" width="14" height="8" />
                    <rect x="70" y="86" width="8" height="24" />
                    <rect x="86" y="92" width="24" height="8" />
                  </svg>
                  <div className="text-[10px] text-zinc-500">Kapsul Digital Studio</div>
                </div>

                <div className="sm:col-span-8 space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-zinc-700 mb-1">
                      Nama Pengirim Rekening / E-Wallet
                    </label>
                    <input
                      type="text"
                      required
                      value={formPayer}
                      onChange={(e) => setFormPayer(e.target.value)}
                      placeholder="Contoh: Reza Pratama (BCA)"
                      className="w-full rounded-xl bg-white border border-[#E4E4E7] focus:border-zinc-900 focus:outline-none px-3.5 py-2 text-sm text-zinc-900"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-700 mb-1">
                      Upload Screenshot Bukti Transfer
                    </label>
                    <label className="block cursor-pointer rounded-xl border border-dashed border-zinc-300 hover:border-zinc-900 bg-white p-3.5 text-center transition">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleReceiptUpload}
                        className="hidden"
                      />
                      {draftReceipt.url ? (
                        <div className="flex items-center gap-3 text-left">
                          <img
                            src={draftReceipt.url}
                            alt="Bukti"
                            className="w-10 h-12 object-cover rounded-lg border border-[#E4E4E7] shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="text-xs font-semibold text-zinc-900 truncate">
                              {draftReceipt.name}
                            </div>
                            <div className="text-[11px] text-emerald-600">
                              Siap dikirim ke antrean verifikasi
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div>
                          <div className="text-xs font-medium text-zinc-700">
                            Klik untuk pilih screenshot transfer
                          </div>
                          <div className="text-[11px] text-zinc-400 mt-0.5">
                            PNG, JPG (Maks. 5MB)
                          </div>
                        </div>
                      )}
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {!configured && (
              <p role="status" className="text-xs text-amber-700">
                Harga pembayaran belum tersedia. Coba muat ulang sebelum melanjutkan pemesanan.
              </p>
            )}
            <div className="pt-1 flex items-center justify-between gap-3">
              <span className="text-xs text-[#71717A]">
                Status awal di database: <code className="font-mono text-zinc-700">pending</code>
              </span>
              <button
                type="submit"
                disabled={
                  busy ||
                  processingPhotos.some(Boolean) ||
                  !configured ||
                  !process.env.NEXT_PUBLIC_QRIS_IMAGE_URL
                }
                className="px-6 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white font-medium text-sm active:scale-[0.985] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Kirim Pesanan →
              </button>
            </div>
          </form>
        </section>
      )}
    </>
  );
}
