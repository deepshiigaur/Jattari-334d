import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

export function Splash() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setShow(false), 1600);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-royal-deep"
        >
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="flex flex-col items-center"
          >
            <div className="relative">
              <div className="absolute -inset-4 rounded-full bg-gold/20 blur-xl animate-pulse" />
              <img
                src="/images/jattari-logo.webp"
                alt="Jattari, Aligarh, Uttar Pradesh"
                className="relative w-56 max-w-[80vw] drop-shadow-[0_2px_8px_rgba(245,197,66,0.45)]"
              />
            </div>
          </motion.div>
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 160 }}
            transition={{ delay: 0.3, duration: 1 }}
            className="mt-6 h-0.5 rounded-full bg-gold-gradient"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
