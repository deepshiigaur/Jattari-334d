import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { GalleryItem } from '@/data/gallery';

export function GalleryLightbox({
  items,
  index,
  onClose,
  onNav,
  reducedMotion,
}: {
  items: GalleryItem[];
  index: number | null;
  onClose: () => void;
  onNav: (index: number) => void;
  reducedMotion: boolean;
}) {
  const open = index !== null && items.length > 0;
  const activeIndex =
    index === null || !items.length ? 0 : ((index % items.length) + items.length) % items.length;
  const current = items[activeIndex];
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  const touchStartX = useRef<number | null>(null);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    setImageFailed(false);
  }, [current?.id]);

  const next = useCallback(() => {
    if (!items.length) return;
    onNav((activeIndex + 1) % items.length);
  }, [activeIndex, items.length, onNav]);

  const previous = useCallback(() => {
    if (!items.length) return;
    onNav((activeIndex - 1 + items.length) % items.length);
  }, [activeIndex, items.length, onNav]);

  useEffect(() => {
    if (!open) return;
    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousRootOverflow = document.documentElement.style.overflow;
    const previousOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    const focusFrame = window.requestAnimationFrame(() => closeButtonRef.current?.focus());

    return () => {
      window.cancelAnimationFrame(focusFrame);
      document.documentElement.style.overflow = previousRootOverflow;
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        next();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        previous();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [next, open, previous]);

  useEffect(() => {
    if (!open || items.length < 2) return;
    const nextImage = new Image();
    const previousImage = new Image();
    nextImage.src = items[(activeIndex + 1) % items.length].image;
    previousImage.src = items[(activeIndex - 1 + items.length) % items.length].image;
  }, [activeIndex, items, open]);

  const handleDialogKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Tab') return;
    const buttons = event.currentTarget.querySelectorAll<HTMLButtonElement>(
      '.gallery-lightbox-focusable:not(:disabled)',
    );
    if (!buttons.length) return;
    const first = buttons[0];
    const last = buttons[buttons.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch') touchStartX.current = event.clientX;
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'touch' || touchStartX.current === null) return;
    const delta = event.clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 48) {
      if (delta < 0) next();
      else previous();
    }
  };

  return createPortal(
    <AnimatePresence>
      {open && current && (
        <motion.div
          className="gallery-lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${current.title} gallery image`}
            className="gallery-lightbox"
            initial={{ opacity: 0, y: reducedMotion ? 0 : 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reducedMotion ? 0 : 20 }}
            transition={{ duration: reducedMotion ? 0.15 : 0.3 }}
            onClick={(event) => event.stopPropagation()}
            onKeyDown={handleDialogKeyDown}
          >
            <button
              ref={closeButtonRef}
              type="button"
              className="gallery-lightbox-close gallery-lightbox-focusable"
              aria-label="Close gallery"
              onClick={onClose}
            >
              <X aria-hidden="true" />
            </button>
            <button
              type="button"
              className="gallery-lightbox-nav gallery-lightbox-prev gallery-lightbox-focusable"
              aria-label="Previous image"
              onClick={previous}
            >
              <ChevronLeft aria-hidden="true" />
            </button>
            <div className="gallery-lightbox-content">
              <div
                className="gallery-lightbox-image-wrap"
                onPointerDown={handlePointerDown}
                onPointerUp={handlePointerUp}
              >
                {!imageFailed && (
                  <motion.img
                    key={current.id}
                    layoutId={`gallery-image-${current.id}`}
                    src={current.image}
                    alt={current.alt}
                    draggable={false}
                    onError={() => setImageFailed(true)}
                    initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.98 }}
                    animate={{ opacity: 1, scale: reducedMotion ? 1 : 1.035 }}
                    transition={{
                      opacity: { duration: 0.25 },
                      scale: { duration: reducedMotion ? 0 : 12, ease: 'linear' },
                      layout: reducedMotion ? { duration: 0.01 } : { type: 'spring', stiffness: 260, damping: 28 },
                    }}
                    className="gallery-lightbox-image"
                  />
                )}
              </div>
              <div className="gallery-lightbox-copy">
                <div>
                  <p className="gallery-lightbox-category">{current.category}</p>
                  <h3 className="font-display">{current.title}</h3>
                  <p className="gallery-lightbox-caption">{current.caption}</p>
                </div>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={activeIndex}
                    className="gallery-lightbox-counter"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: reducedMotion ? 0.1 : 0.2 }}
                  >
                    {String(activeIndex + 1).padStart(2, '0')} /{' '}
                    {String(items.length).padStart(2, '0')}
                  </motion.span>
                </AnimatePresence>
              </div>
              <div className="gallery-lightbox-thumbnails" aria-label="Gallery thumbnails">
                {items.map((item, itemIndex) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`gallery-lightbox-thumbnail gallery-lightbox-focusable ${
                      activeIndex === itemIndex ? 'is-active' : ''
                    }`}
                    aria-label={`Show ${item.title}`}
                    aria-current={activeIndex === itemIndex ? 'true' : undefined}
                    onClick={() => onNav(itemIndex)}
                  >
                    <img src={item.image} alt="" loading="lazy" />
                  </button>
                ))}
              </div>
            </div>
            <button
              type="button"
              className="gallery-lightbox-nav gallery-lightbox-next gallery-lightbox-focusable"
              aria-label="Next image"
              onClick={next}
            >
              <ChevronRight aria-hidden="true" />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
