import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Layout
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { QuickWhatsApp } from '@/components/ui/QuickWhatsApp';
import { SectionDots } from '@/components/ui/SectionDots';
import { BrandMark } from '@/components/ui/Icons';

// Sections
import { Hero } from '@/components/sections/Hero';
import { Portfolio } from '@/components/sections/Portfolio';
import { Reels } from '@/components/sections/Reels';
import { Services } from '@/components/sections/Services';
import { About } from '@/components/sections/About';
import { Process } from '@/components/sections/Process';
import { CTA } from '@/components/sections/CTA';
import { Contact } from '@/components/sections/Contact';

function LoadingScreen({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onDone, 1100);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] hero-botanical-bg flex flex-col items-center justify-center px-6"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center justify-center text-center"
      >
        <div className="mb-4 drop-shadow-[0_18px_36px_rgba(7,15,13,0.55)]">
          <BrandMark size={64} />
        </div>
        <span className="font-display text-brand-cream tracking-[0.18em] text-3xl sm:text-5xl headline-3d">
          MATHEESHA MIHISARA
        </span>
        <motion.div
          className="h-[2px] rounded-full bg-brand-gold mt-3"
          initial={{ width: 0 }}
          animate={{ width: '110px' }}
          transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.p
          className="font-heading text-brand-mist text-[11px] tracking-[0.28em] uppercase mt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.32 }}
        >
          Photography · Filmmaking · Design
        </motion.p>
      </motion.div>
    </motion.div>
  );
}

export default function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <div className="grain-overlay" aria-hidden="true" />

      <AnimatePresence mode="wait">
        {!loaded ? (
          <LoadingScreen key="loader" onDone={() => setLoaded(true)} />
        ) : (
          <motion.div
            key="app"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45 }}
          >
            <a
              href="#home"
              className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:bg-brand-gold focus:text-brand-deep focus:px-4 focus:py-2 focus:rounded-full focus:text-sm focus:font-semibold"
            >
              Skip to content
            </a>

            <Navbar />
            <SectionDots />

            <main id="main-content">
              <Hero />
              <Portfolio />
              <Reels />
              <Services />
              <About />
              <Process />
              <CTA />
              <Contact />
            </main>

            <Footer />
            <QuickWhatsApp />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
