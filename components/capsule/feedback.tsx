import { memo } from 'react';
import type { CapsuleController } from './use-capsule-controller';
export default memo(function Feedback({
  hearts,
  toasts,
}: Pick<CapsuleController, 'hearts' | 'toasts'>) {
  return (
    <>
      <div aria-hidden="true">
        {hearts.map((h) => (
          <span
            key={h.id}
            style={{ left: h.x, top: h.y }}
            className="fixed pointer-events-none z-[150] text-xl animate-bounce"
          >
            {h.emoji}
          </span>
        ))}
      </div>
      <div
        role="status"
        className="fixed bottom-5 right-5 z-[140] flex flex-col gap-2 max-w-xs pointer-events-none"
      >
        {toasts.map((t) => (
          <div key={t.id} className="bg-zinc-900 text-white px-4 py-2.5 rounded-xl text-xs">
            {t.text}
          </div>
        ))}
      </div>
    </>
  );
});
