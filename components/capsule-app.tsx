'use client';
import dynamic from 'next/dynamic';
import SiteNav from './site-nav';
import Feedback from './capsule/feedback';
import { useCapsuleController } from './capsule/use-capsule-controller';
import type { CapsulePageProps } from './capsule/model';
function Loading() {
  return (
    <p role="status" className="p-6 text-center">
      Memuat…
    </p>
  );
}
const OrderForm = dynamic(() => import('./capsule/order-form'), {
  loading: Loading,
});
const AdminDashboard = dynamic(() => import('./capsule/admin-dashboard'), {
  loading: Loading,
});
const Recipient = dynamic(() => import('./capsule/recipient'), {
  loading: Loading,
});
const ReceiptPreview = dynamic(() => import('./capsule/receipt-preview'), {
  loading: Loading,
});
const Envelope = dynamic(() => import('./capsule/envelope'), {
  loading: Loading,
});
const LetterModal = dynamic(() => import('./capsule/letter-modal'), {
  loading: Loading,
});
const WorryReveal = dynamic(() => import('./capsule/worry-reveal'), {
  loading: Loading,
});
export default function CapsuleApp(props: CapsulePageProps) {
  const c = useCapsuleController(props);
  return (
    <div
      style={
        c.step === 'capsule'
          ? {
              backgroundColor: c.capsuleTokens.bg,
              backgroundImage: `radial-gradient(${c.capsuleTokens.dot} 1.2px, transparent 1.2px)`,
              backgroundSize: '20px 20px',
              color: c.capsuleTokens.textMain,
            }
          : undefined
      }
      className={`${c.step !== 'capsule' ? 'studio-theme' : ''} min-h-screen flex flex-col bg-[#FAFAF9] text-[#18181B] antialiased`}
    >
      <Feedback hearts={c.hearts} toasts={c.toasts} />
      {(c.step !== 'capsule' || props.demo) && <SiteNav />}
      <main
        className={`flex-1 w-full mx-auto ${c.step === 'capsule' ? `max-w-7xl px-4 py-6 sm:px-8 sm:py-8 lg:px-12 lg:py-12 ${!c.capsuleUnlocked ? 'flex flex-col justify-center' : ''}` : 'max-w-5xl px-4 sm:px-6 py-7'}`}
      >
        {c.step === 'form' && <OrderForm {...c} />}
        {c.step === 'admin' && <AdminDashboard {...c} />}
        {c.step === 'capsule' && <Recipient {...c} />}
      </main>
      {c.zoomedReceiptOrder && <ReceiptPreview {...c} />} {c.envelopeSeq && <Envelope {...c} />}{' '}
      {c.activeModalCardKey && <LetterModal {...c} />} {c.shredderFx && <WorryReveal {...c} />}
    </div>
  );
}
