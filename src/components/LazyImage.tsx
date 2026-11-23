import { useState } from 'react';
import { motion } from 'framer-motion';

export function LazyImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  aspect = 'aspect-[4/3]',
  layoutId,
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  aspect?: string;
  layoutId?: string;
  priority?: boolean;
}) {
  const [imageState, setImageState] = useState<{
    src: string;
    status: 'loaded' | 'failed';
  } | null>(null);
  const loaded = imageState?.src === src && imageState.status === 'loaded';
  const failed = imageState?.src === src && imageState.status === 'failed';

  return (
    <motion.div
      layoutId={layoutId}
      className={`relative overflow-hidden ${aspect} ${className}`}
      transition={{ layout: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
    >
      {(!loaded || failed) && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 ${
            failed
              ? 'bg-gradient-to-br from-royal-deep via-royal to-maroon-deep'
              : 'animate-pulse bg-gradient-to-br from-royal-deep/10 via-gold/10 to-royal-deep/10'
          }`}
        />
      )}
      {!failed && (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setImageState({ src, status: 'loaded' })}
          onError={() => setImageState({ src, status: 'failed' })}
          className={`h-full w-full object-cover transition-all duration-300 ${
            loaded ? 'scale-100 blur-0 opacity-100' : 'scale-105 blur-md opacity-0'
          } ${imgClassName}`}
        />
      )}
    </motion.div>
  );
}
