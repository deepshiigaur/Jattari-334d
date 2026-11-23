import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useCallback, useEffect } from 'react';

export function Lightbox({
  images,
  index,
  onClose,
  onNav,
}: {
  images: string[];
  index: number | null;
  onClose: () => void;
  onNav: (i: number) => void;
}) {
  const open = index !== null;

  const next = useCallback(() => {
    if (index === null) return;
    onNav((index + 1) % images.length);
  }, [index, images.length, onNav]);

  const prev = useCallback(() => {
    if (index === null) return;
    onNav((index - 1 + images.length) % images.length);
  }, [index, images.length, onNav]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, next, prev, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-royal-deep/95 backdrop-blur-md p-4"
          onClick={onClose}
        >
          <button
            className="absolute right-5 top-5 rounded-full bg-gold p-2 text-royal-deep hover:scale-110 transition"
            onClick={onClose}
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>
          <button
            className="absolute left-3 sm:left-6 rounded-full bg-white/10 p-2 text-cream hover:bg-gold hover:text-royal-deep transition"
            onClick={(e) => { e.stopPropagation(); prev(); }}
            aria-label="Previous"
          >
            <ChevronLeft className="h-7 w-7" />
          </button>
          <motion.img
            key={index}
            src={images[index!]}
            alt="Gallery view"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="max-h-[85vh] max-w-[90vw] rounded-xl border-2 border-gold/40 object-contain shadow-gold-glow"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            className="absolute right-3 sm:right-6 rounded-full bg-white/10 p-2 text-cream hover:bg-gold hover:text-royal-deep transition"
            onClick={(e) => { e.stopPropagation(); next(); }}
            aria-label="Next"
          >
            <ChevronRight className="h-7 w-7" />
          </button>
          <span className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-4 py-1 text-sm text-cream">
            {(index! + 1)} / {images.length}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
