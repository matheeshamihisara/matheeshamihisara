import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, ArrowUp } from 'lucide-react';
import { contactInfo } from '@/data/content';

export function QuickWhatsApp() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <div
      className="fixed z-40 flex flex-col items-end gap-2.5 right-4 sm:right-6 pointer-events-auto"
      style={{ bottom: 'calc(1.25rem + env(safe-area-inset-bottom, 0px))' }}
    >
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.7, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.7, y: 10 }}
            transition={{ duration: 0.2 }}
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-brand-forest/95 border border-brand-cream/20 text-brand-mist hover:text-brand-gold hover:border-brand-gold active:scale-95 flex items-center justify-center shadow-xl backdrop-blur-md transition-all"
          >
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>

      <motion.a
        href={contactInfo.whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat directly with Matheesha Mihisara on WhatsApp"
        className="group relative flex items-center gap-2 bg-brand-gold hover:bg-brand-gold-bright active:scale-95 text-brand-deep px-4 py-2.5 sm:px-5 sm:py-3 rounded-full shadow-[0_14px_34px_-10px_rgba(227,180,90,0.6)] border border-white/30 transition-all duration-300 select-none"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 0.4 }}
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-deep opacity-60" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-deep" />
        </span>
        <MessageCircle size={18} className="fill-current flex-shrink-0" />
        <span className="font-heading text-xs font-bold tracking-wider uppercase pr-0.5">
          WhatsApp
        </span>
      </motion.a>
    </div>
  );
}
