'use client';

import type { CapsuleController } from './use-capsule-controller';
type Props = Pick<
  CapsuleController,
  'zoomedReceiptOrder' | 'setZoomedReceiptOrderId' | 'handleVerifyPayment'
>;
export default function ReceiptPreview({
  zoomedReceiptOrder,
  setZoomedReceiptOrderId,
  handleVerifyPayment,
}: Props) {
  return (
    <>
      {zoomedReceiptOrder && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setZoomedReceiptOrderId(null);
          }}
          className="fixed inset-0 z-[110] flex items-center justify-center bg-zinc-950/50 backdrop-blur-xs p-4"
        >
          <div className="w-full max-w-sm bg-white border border-[#E4E4E7] rounded-3xl p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-[#71717A]">
                  Bukti Transfer • {zoomedReceiptOrder.id}
                </div>
                <h4 className="text-sm font-bold text-zinc-900">
                  {zoomedReceiptOrder.payment.payerName}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setZoomedReceiptOrderId(null)}
                className="w-8 h-8 rounded-full bg-zinc-100 text-zinc-600 text-xs cursor-pointer"
              >
                ✕
              </button>
            </div>
            <div className="bg-[#FAFAF9] rounded-2xl p-4 flex justify-center border border-[#E4E4E7]">
              <img
                src={zoomedReceiptOrder.payment.receiptUrl}
                alt="Bukti Transfer"
                className="max-h-72 rounded-xl"
              />
            </div>
            {!zoomedReceiptOrder.payment.verified && (
              <button
                type="button"
                onClick={() => {
                  handleVerifyPayment(zoomedReceiptOrder.id);
                  setZoomedReceiptOrderId(null);
                }}
                className="w-full py-2.5 rounded-xl bg-zinc-900 text-white font-medium text-xs cursor-pointer"
              >
                Konfirmasi Mutasi Valid
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
}
