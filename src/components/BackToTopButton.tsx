import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp } from 'lucide-react';

interface BackToTopButtonProps {
  label: string;
}

export function BackToTopButton({ label }: BackToTopButtonProps) {
  const [visible, setVisible] = useState(false);
  const [liftOffset, setLiftOffset] = useState(0);

  useEffect(() => {
    const updatePosition = () => {
      const scrolled = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const reachedLowerHalf =
        docHeight > 0 ? scrolled / docHeight > 0.45 : scrolled > 400;
      setVisible(reachedLowerHalf || scrolled > 480);

      // Keep the floating arrow cleanly above the oversized footer watermark
      const footerEl = document.querySelector('footer');
      if (footerEl) {
        const footerRect = footerEl.getBoundingClientRect();
        const visibleFooterHeight = Math.max(
          0,
          window.innerHeight - footerRect.top
        );
        // Lift button above the footer area once the footer enters the viewport
        setLiftOffset(visibleFooterHeight > 0 ? visibleFooterHeight + 16 : 0);
      }
    };

    updatePosition();
    window.addEventListener('scroll', updatePosition, { passive: true });
    window.addEventListener('resize', updatePosition, { passive: true });
    return () => {
      window.removeEventListener('scroll', updatePosition);
      window.removeEventListener('resize', updatePosition);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label={label}
          title={label}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: -liftOffset,
          }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-6 right-5 sm:right-6 z-30 w-11 h-11 rounded-xl bg-[#0D0F0D]/95 backdrop-blur-md border border-[#C2F53B]/55 hover:border-[#C2F53B] text-[#C2F53B] hover:bg-[#C2F53B] hover:text-[#060706] flex items-center justify-center transition-colors duration-150 shadow-[0_8px_28px_rgba(0,0,0,0.55)] will-change-transform"
        >
          <ArrowUp className="w-5 h-5" strokeWidth={2.2} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
