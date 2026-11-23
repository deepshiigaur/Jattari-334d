import { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '@/hooks/useReducedMotion';

export function CursorGlow() {
  const reduced = usePrefersReducedMotion();
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (reduced) return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    setEnabled(isFinePointer);
    if (!isFinePointer) return;
    const onMove = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, [reduced]);

  if (!enabled) return null;

  return (
    <div
      className="pointer-events-none fixed z-[90] h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-3xl transition-transform duration-150"
      style={{
        left: pos.x,
        top: pos.y,
        background: 'radial-gradient(circle, rgba(245,197,66,0.5), transparent 70%)',
      }}
    />
  );
}
