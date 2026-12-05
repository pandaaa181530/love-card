'use client';
import PricingEditor from './pricing-editor';
import { createClient } from '@/utils/supabase/client';
import { CARD_KEYS, DEFAULT_CARDS } from './model';
import type { AdminOrderFilter } from './model';

import type { CapsuleController } from './use-capsule-controller';
type Props = Pick<
  CapsuleController,
  | 'step'
  | 'isAdminAuth'
  | 'handleAdminLogin'
  | 'adminEmail'
  | 'setAdminEmail'
  | 'adminPass'
  | 'setAdminPass'
  | 'showToast'
  | 'setIsAdminAuth'
  | 'setOrdersDB'
  | 'setRevenueSummary'
  | 'setZoomedReceiptOrderId'
  | 'paidCount'
  | 'unverifiedCount'
  | 'revenueSummary'
  | 'publishedCount'
  | 'ordersDB'
  | 'request'
  | 'setStep'
  | 'adminSearch'
  | 'setAdminSearch'
  | 'setAdminPage'
  | 'setAdminFilter'
  | 'adminFilter'
  | 'pagedAdminOrders'
  | 'inspectedOrder'
  | 'setSelectedOrderId'
  | 'filteredAdminOrders'
  | 'startIdx'
  | 'ADMIN_PAGE_SIZE'
  | 'safeAdminPage'
  | 'totalAdminPages'
  | 'handleVerifyPayment'
  | 'copyTextSafe'
  | 'handlePublishOrder'
>;
export default function AdminDashboard({
  step,
  isAdminAuth,
  handleAdminLogin,
  adminEmail,
  setAdminEmail,
  adminPass,
  setAdminPass,
  showToast,
  setIsAdminAuth,
  setOrdersDB,
  setRevenueSummary,
  setZoomedReceiptOrderId,
  paidCount,
  unverifiedCount,
  revenueSummary,
  publishedCount,
  ordersDB,
  request,
  setStep,
  adminSearch,
  setAdminSearch,
  setAdminPage,
  setAdminFilter,
  adminFilter,
  pagedAdminOrders,
  inspectedOrder,
  setSelectedOrderId,
  filteredAdminOrders,
  startIdx,
  ADMIN_PAGE_SIZE,
  safeAdminPage,
  totalAdminPages,
  handleVerifyPayment,
  copyTextSafe,
  handlePublishOrder,
}: Props) {
  return (
    <>
      {step === 'admin' && (
        <section>
          {!isAdminAuth ? (
            /* 2A. Private Admin Login Gate */
            <div className="max-w-sm mx-auto py-8">
              <div className="bg-white border border-[#E4E4E7] rounded-2xl p-6 sm:p-7 shadow-2xs space-y-5">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-zinc-100 text-zinc-700 text-[11px] font-mono">
                    <span>🔒 Supabase Auth • Private</span>
                  </div>
                  <h1 className="text-lg font-bold text-zinc-900 pt-1">Login Owner Dashboard</h1>
                  <p className="text-xs text-[#71717A]">
                    Halaman ini terkunci dan hanya bisa diakses oleh pemilik sistem.
                  </p>
                </div>

                <form onSubmit={handleAdminLogin} className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-medium text-zinc-700 mb-1">
                      Email Owner
                    </label>
                    <input
                      type="email"
                      required
                      value={adminEmail}
                      onChange={(e) => setAdminEmail(e.target.value)}
                      className="w-full rounded-xl bg-[#FAFAF9] border border-[#E4E4E7] focus:border-zinc-900 focus:bg-white focus:outline-none px-3.5 py-2 text-sm font-mono text-zinc-900"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-zinc-700 mb-1">
                      Password / Master Key
                    </label>
                    <input
                      type="password"
                      required
                      value={adminPass}
                      onChange={(e) => setAdminPass(e.target.value)}
                      placeholder="Masukkan password..."
                      className="w-full rounded-xl bg-[#FAFAF9] border border-[#E4E4E7] focus:border-zinc-900 focus:bg-white focus:outline-none px-3.5 py-2 text-sm font-mono text-zinc-900"
                    />
                    <div className="mt-1.5 flex items-center justify-between text-[11px] text-[#71717A]">
                      <span>Login menggunakan akun operator Supabase.</span>
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white font-medium text-sm active:scale-[0.985] cursor-pointer"
                  >
                    Buka Dashboard Saya
                  </button>
                </form>
              </div>
            </div>
          ) : (
            /* 2B. Simple Authenticated Owner Dashboard */
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span className="text-xs font-mono text-zinc-500">
                      {adminEmail} • Authenticated
                    </span>
                  </div>
                  <h1 className="text-xl font-bold text-zinc-900 mt-0.5">
                    Dashboard Pesanan & Verifikasi
                  </h1>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      const { error } = await createClient().auth.signOut();
                      if (error) throw error;
                    } catch {
                      showToast('Logout gagal. Coba lagi.');
                      return;
                    }
                    setIsAdminAuth(false);
                    setAdminPass('');
                    setOrdersDB([]);
                    setRevenueSummary(null);
                    setZoomedReceiptOrderId(null);
                    showToast('Dashboard dikunci kembali');
                  }}
                  className="px-3.5 py-1.5 rounded-xl bg-white hover:bg-zinc-50 border border-[#E4E4E7] text-xs font-medium text-zinc-700 cursor-pointer"
                >
                  🔒 Kunci Dashboard
                </button>
              </div>

              <PricingEditor />
              {/* 3 KPI Summary Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <div className="bg-white border border-[#E4E4E7] rounded-2xl p-4">
                  <div className="text-xs text-[#71717A]">Sudah Transfer</div>
                  <div className="text-xl font-bold text-zinc-900 mt-1">{paidCount} Orang</div>
                  <div className="text-[11px] text-amber-700 mt-0.5">
                    {unverifiedCount > 0
                      ? `${unverifiedCount} menunggu verifikasi`
                      : 'Semua mutasi valid'}
                  </div>
                </div>
                <div className="bg-white border border-[#E4E4E7] rounded-2xl p-4">
                  <div className="text-xs text-[#71717A]">Total Dana Masuk</div>
                  <div className="text-xl font-bold text-zinc-900 mt-1">
                    Rp{' '}
                    {(
                      revenueSummary?.total_revenue_idr ??
                      ordersDB
                        .filter((order) => order.payment.verified)
                        .reduce((total, order) => total + (order.payment.amountIdr || 0), 0)
                    ).toLocaleString('id-ID')}
                  </div>
                  <div className="text-[11px] text-zinc-400 mt-0.5">Tabel public.orders</div>
                </div>
                <div className="bg-white border border-[#E4E4E7] rounded-2xl p-4">
                  <div className="text-xs text-[#71717A]">URL Kapsul Aktif</div>
                  <div className="text-xl font-bold text-zinc-900 mt-1">{publishedCount} Link</div>
                  <div className="text-[11px] text-zinc-400 mt-0.5">Single-repo /[slug]</div>
                </div>
              </div>

              {/* Split Workspace */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                {/* Left: Compact, Searchable, Filterable & Paginated Order List */}
                <div className="lg:col-span-5 bg-white border border-[#E4E4E7] rounded-2xl p-4 sm:p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <h2 className="text-sm font-bold text-zinc-900">Daftar Order Masuk</h2>
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-zinc-100 text-zinc-600">
                        {ordersDB.length}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          request('GET')
                            .then((data) => setOrdersDB(data.orders))
                            .catch((error) => showToast(error.message))
                        }
                        className="text-[11px] font-medium text-zinc-500 hover:text-zinc-900 underline cursor-pointer"
                      >
                        Muat ulang
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep('form')}
                        className="text-[11px] font-medium text-zinc-500 hover:text-zinc-900 cursor-pointer"
                      >
                        + Form
                      </button>
                    </div>
                  </div>

                  {/* Search Input */}
                  <div className="relative">
                    <input
                      type="text"
                      value={adminSearch}
                      onChange={(e) => {
                        setAdminSearch(e.target.value);
                        setAdminPage(1);
                      }}
                      placeholder="Cari /slug, nama, atau ORD..."
                      className="w-full rounded-xl bg-[#FAFAF9] border border-[#E4E4E7] focus:border-zinc-900 focus:bg-white focus:outline-none pl-8 pr-7 py-1.5 text-xs text-zinc-900 placeholder:text-zinc-400"
                    />
                    <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-zinc-400 text-xs pointer-events-none">
                      ⌕
                    </span>
                    {adminSearch && (
                      <button
                        type="button"
                        onClick={() => {
                          setAdminSearch('');
                          setAdminPage(1);
                        }}
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-[11px] text-zinc-400 hover:text-zinc-800 cursor-pointer"
                      >
                        ✕
                      </button>
                    )}
                  </div>

                  {/* Filter Tabs */}
                  <div className="grid grid-cols-3 gap-1 bg-[#FAFAF9] p-1 rounded-xl border border-[#E4E4E7] text-[11px]">
                    {(
                      [
                        { key: 'all', label: `Semua (${ordersDB.length})` },
                        {
                          key: 'unverified',
                          label: `Cek Bukti (${unverifiedCount})`,
                        },
                        {
                          key: 'published',
                          label: `Live (${publishedCount})`,
                        },
                      ] as { key: AdminOrderFilter; label: string }[]
                    ).map((tab) => (
                      <button
                        key={tab.key}
                        type="button"
                        onClick={() => {
                          setAdminFilter(tab.key);
                          setAdminPage(1);
                        }}
                        className={`py-1 px-2 rounded-lg cursor-pointer ${
                          adminFilter === tab.key
                            ? 'font-semibold bg-white text-zinc-900 shadow-2xs'
                            : 'font-medium text-zinc-500 hover:text-zinc-900'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  {/* Compact Scrollable List */}
                  <div className="divide-y divide-[#E4E4E7] border border-[#E4E4E7] rounded-xl overflow-y-auto max-h-[370px] bg-white">
                    {pagedAdminOrders.length === 0 ? (
                      <div className="py-10 px-4 text-center text-xs text-[#71717A]">
                        Tidak ada pesanan yang cocok dengan filter saat ini.
                      </div>
                    ) : (
                      pagedAdminOrders.map((o) => {
                        const selected = o.id === inspectedOrder?.id;
                        const dotColor =
                          o.status === 'published'
                            ? 'bg-emerald-500'
                            : o.payment.verified
                              ? 'bg-sky-500'
                              : 'bg-amber-400';

                        return (
                          <div
                            key={o.id}
                            onClick={() => setSelectedOrderId(o.id)}
                            className={`cursor-pointer px-3.5 py-2.5 transition flex items-center justify-between gap-2.5 ${
                              selected ? 'bg-zinc-100/90' : 'bg-white hover:bg-[#FAFAF9]'
                            }`}
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <span className={`w-2 h-2 rounded-full shrink-0 ${dotColor}`} />
                              <div className="min-w-0">
                                <div className="flex items-center gap-1.5">
                                  <span className="text-xs font-mono font-bold text-zinc-900 truncate">
                                    /{o.slug}
                                  </span>
                                  <span className="text-[10px] font-mono text-zinc-400 shrink-0">
                                    {o.id}
                                  </span>
                                </div>
                                <div className="text-[11px] text-zinc-500 truncate">
                                  {o.recipientName} <span className="text-zinc-300">•</span>{' '}
                                  {o.senderName}
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-1.5 shrink-0">
                              {o.payment.verified ? (
                                <span className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200/80">
                                  Lunas
                                </span>
                              ) : (
                                <span className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-amber-50 text-amber-800 border border-amber-200/80">
                                  Cek
                                </span>
                              )}
                              <span className="text-zinc-400 text-xs">{selected ? '●' : '›'}</span>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>

                  {/* Pagination Bar */}
                  <div className="flex items-center justify-between pt-1 text-[11px] text-[#71717A]">
                    <span>
                      {filteredAdminOrders.length === 0
                        ? '0 pesanan ditemukan'
                        : `Menampilkan ${startIdx + 1}–${Math.min(
                            startIdx + ADMIN_PAGE_SIZE,
                            filteredAdminOrders.length,
                          )} dari ${filteredAdminOrders.length}`}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={safeAdminPage <= 1}
                        onClick={() => setAdminPage((p) => Math.max(1, p - 1))}
                        className="px-2.5 py-1 rounded-lg border border-[#E4E4E7] bg-white hover:bg-zinc-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                      >
                        ←
                      </button>
                      <button
                        type="button"
                        disabled={safeAdminPage >= totalAdminPages}
                        onClick={() => setAdminPage((p) => Math.min(totalAdminPages, p + 1))}
                        className="px-2.5 py-1 rounded-lg border border-[#E4E4E7] bg-white hover:bg-zinc-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                      >
                        →
                      </button>
                    </div>
                  </div>
                </div>

                {/* Right: Order Inspector */}
                {inspectedOrder && (
                  <div className="lg:col-span-7 bg-white border border-[#E4E4E7] rounded-2xl p-5 sm:p-6 space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E4E4E7] pb-4">
                      <div>
                        <span className="text-[11px] font-mono text-zinc-400">
                          Detail & Verifikasi
                        </span>
                        <h3 className="text-base font-bold text-zinc-900 mt-0.5">
                          {inspectedOrder.id} • /{inspectedOrder.slug}
                        </h3>
                      </div>
                      {!inspectedOrder.payment.verified ? (
                        <span className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-amber-50 text-amber-800 border border-amber-200">
                          Menunggu verifikasi
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                          {inspectedOrder.status === 'published' ? 'Published' : 'Siap Publish'}
                        </span>
                      )}
                    </div>

                    {/* Receipt Verification Box */}
                    <div className="bg-[#FAFAF9] border border-[#E4E4E7] rounded-xl p-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          onClick={() => setZoomedReceiptOrderId(inspectedOrder.id)}
                          src={inspectedOrder.payment.receiptUrl}
                          alt="Bukti"
                          className="w-10 h-12 object-cover rounded-lg border border-[#E4E4E7] cursor-zoom-in shrink-0 bg-white"
                        />
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-zinc-900 truncate">
                            {inspectedOrder.payment.payerName} • {inspectedOrder.payment.amount}
                          </div>
                          <button
                            type="button"
                            onClick={() => setZoomedReceiptOrderId(inspectedOrder.id)}
                            className="text-[11px] text-zinc-500 hover:text-zinc-900 underline cursor-pointer"
                          >
                            Perbesar bukti transfer
                          </button>
                        </div>
                      </div>
                      <div className="shrink-0 w-full sm:w-auto">
                        {inspectedOrder.payment.verified ? (
                          <span className="inline-flex items-center px-3 py-1 rounded-lg text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                            ✓ Mutasi Valid
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleVerifyPayment(inspectedOrder.id)}
                            className="w-full sm:w-auto px-3.5 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white font-medium text-xs cursor-pointer"
                          >
                            Verifikasi Mutasi
                          </button>
                        )}
                      </div>
                    </div>

                    {/* 6 Custom Cards Grid */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-zinc-700">
                          Isi 6 Kartu Kustom
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            copyTextSafe(
                              `'${inspectedOrder.slug}': ${JSON.stringify(inspectedOrder, null, 2)},`,
                              `Snippet /${inspectedOrder.slug} disalin`,
                            )
                          }
                          className="text-[11px] font-mono text-zinc-500 hover:text-zinc-900 underline cursor-pointer"
                        >
                          Copy JSON snippet
                        </button>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-52 overflow-y-auto pr-1">
                        {CARD_KEYS.map((k, idx) => {
                          const c = inspectedOrder.cards[k] || DEFAULT_CARDS[k];
                          return (
                            <div
                              key={k}
                              className="bg-[#FAFAF9] border border-[#E4E4E7] rounded-xl p-2.5"
                            >
                              <div className="text-[10px] font-medium text-zinc-400">
                                0{idx + 1} • {c.tag}
                              </div>
                              <div className="text-xs font-semibold text-zinc-900 mt-0.5 truncate">
                                {c.title}
                              </div>
                              <p className="text-[11px] text-zinc-500 mt-0.5 line-clamp-2">
                                {c.body}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Publish & Preview Actions */}
                    <div className="pt-1 space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => handlePublishOrder(inspectedOrder)}
                          className={`py-2.5 px-4 rounded-xl font-medium text-xs sm:text-sm ${
                            !inspectedOrder.payment.verified
                              ? 'bg-zinc-100 text-zinc-400 cursor-not-allowed'
                              : 'bg-zinc-900 hover:bg-zinc-800 text-white cursor-pointer'
                          }`}
                        >
                          {!inspectedOrder.payment.verified
                            ? 'Verifikasi bukti dulu'
                            : inspectedOrder.status === 'published'
                              ? `Update /${inspectedOrder.slug}`
                              : `Publish /${inspectedOrder.slug}`}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            window.location.href = `/${inspectedOrder.slug}`;
                          }}
                          className="py-2.5 px-4 rounded-xl bg-white hover:bg-zinc-50 border border-[#E4E4E7] text-zinc-900 font-medium text-xs sm:text-sm cursor-pointer"
                        >
                          Buka Kapsul Penerima →
                        </button>
                      </div>

                      <div className="pt-3 border-t border-[#E4E4E7] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                        <span className="text-[#71717A] font-mono truncate">
                          /{inspectedOrder.slug}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            const msg = `Halo kak ${inspectedOrder.senderName}, kapsul untuk ${inspectedOrder.recipientName} sudah aktif!\n\nLink: ${window.location.origin}/${inspectedOrder.slug}\nPIN: ${inspectedOrder.pin}\n\nTerima kasih sudah memesan.`;
                            copyTextSafe(msg, 'Pesan serah terima WhatsApp disalin');
                          }}
                          className="font-medium text-zinc-700 hover:text-zinc-900 cursor-pointer shrink-0"
                        >
                          Salin pesan WhatsApp →
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </section>
      )}
    </>
  );
}
