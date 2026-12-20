import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, MessageCircle, Phone, Mail } from 'lucide-react';
import { BrandMark, TikTok, Instagram, Youtube, Facebook } from '@/components/ui/Icons';
import { navLinks, contactInfo } from '@/data/content';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [menuOpen]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const ids = navLinks.map((l) => l.href.replace('#', ''));
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveSection(e.target.id);
        });
      },
      { threshold: 0.3, rootMargin: '-64px 0px 0px 0px' }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-brand-deep/88 backdrop-blur-xl border-b border-brand-cream/10 shadow-[0_14px_36px_-16px_rgba(0,0,0,0.65)]'
            : 'bg-transparent'
        }`}
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="container-site">
          <nav className="flex items-center justify-between h-18 sm:h-20 w-full gap-4 py-3">
            {/* Brand Wordmark */}
            <button
              onClick={() => scrollTo('#home')}
              className="flex items-center gap-2.5 sm:gap-3 group text-left flex-shrink-0"
              aria-label="Matheesha Mihisara — go to home"
            >
              <div className="transition-transform duration-300 group-hover:scale-105 group-hover:rotate-[-3deg]">
                <BrandMark size={36} />
              </div>
              <div className="leading-none">
                <span className="block font-display text-lg sm:text-xl tracking-[0.14em] text-brand-cream group-hover:text-brand-gold transition-colors">
                  MATHEESHA
                </span>
                <span className="block font-heading text-[9px] tracking-[0.26em] uppercase text-brand-pistachio">
                  Mihisara
                </span>
              </div>
            </button>

            {/* Desktop Nav with editorial dot separators (inspired by web sample) */}
            <ul className="hidden lg:flex items-center gap-4">
              {navLinks.map((link, idx) => (
                <li key={link.href} className="flex items-center gap-4">
                  <button
                    onClick={() => scrollTo(link.href)}
                    className={`font-heading text-xs tracking-[0.12em] uppercase transition-colors duration-200 ${
                      activeSection === link.href.replace('#', '')
                        ? 'text-brand-gold font-bold'
                        : 'text-brand-cream/85 hover:text-brand-gold font-medium'
                    }`}
                  >
                    {link.label}
                  </button>
                  {idx < navLinks.length - 1 && (
                    <span
                      className="w-1 h-1 rounded-full bg-brand-cream/35"
                      aria-hidden="true"
                    />
                  )}
                </li>
              ))}
            </ul>

            {/* CTA & Mobile controls */}
            <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
              <button
                onClick={() => scrollTo('#contact')}
                className="hidden lg:inline-flex btn-solid-gold py-2.5 px-5 text-[11px]"
              >
                <span>Start a Project</span>
                <ArrowUpRight size={14} />
              </button>

              <a
                href={contactInfo.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="lg:hidden flex items-center gap-1.5 bg-brand-gold text-brand-deep px-3 py-1.5 rounded-full text-[11px] font-heading font-bold tracking-wider uppercase active:scale-95 transition-all"
                aria-label="Chat on WhatsApp"
              >
                <MessageCircle size={13} className="fill-current" />
                <span>Chat</span>
              </a>

              <button
                className="lg:hidden text-brand-cream p-2.5 rounded-full border border-brand-cream/20 bg-brand-deep/55 backdrop-blur-md active:scale-95 transition-all"
                onClick={() => setMenuOpen((p) => !p)}
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={menuOpen}
              >
                {menuOpen ? <X size={19} /> : <Menu size={19} />}
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[60] bg-brand-deep/98 backdrop-blur-2xl flex flex-col justify-between overflow-y-auto px-6 py-6"
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center justify-between border-b border-brand-cream/10 pb-4">
              <div className="flex items-center gap-3">
                <BrandMark size={36} />
                <div className="leading-none">
                  <span className="block font-display text-xl tracking-[0.14em] text-brand-cream">
                    MATHEESHA
                  </span>
                  <span className="block font-heading text-[9px] tracking-[0.26em] uppercase text-brand-pistachio">
                    Mihisara
                  </span>
                </div>
              </div>
              <button
                onClick={() => setMenuOpen(false)}
                className="text-brand-cream p-2.5 rounded-full border border-brand-cream/15 hover:border-brand-gold transition-colors"
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>

            <div className="py-8 my-auto">
              <p className="font-heading text-[10px] tracking-[0.25em] uppercase text-brand-gold font-semibold mb-4">
                Navigation
              </p>
              <ul className="flex flex-col gap-3">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <button
                      onClick={() => scrollTo(link.href)}
                      className={`font-display text-3xl tracking-[0.1em] transition-colors flex items-center justify-between w-full text-left py-1.5 ${
                        activeSection === link.href.replace('#', '')
                          ? 'text-brand-gold'
                          : 'text-brand-cream hover:text-brand-gold'
                      }`}
                    >
                      <span>{link.label}</span>
                      <span className="font-mono text-xs text-brand-muted">0{i + 1}</span>
                    </button>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="pt-5 border-t border-brand-cream/10 flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={contactInfo.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-solid-gold py-3 text-[11px]"
                >
                  <MessageCircle size={14} className="fill-current" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={`tel:${contactInfo.whatsapp.replace(/\s+/g, '')}`}
                  className="btn-outline-cream py-3 text-[11px]"
                >
                  <Phone size={14} />
                  <span>Call</span>
                </a>
              </div>

              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-2.5">
                  {[
                    { href: contactInfo.tiktok, label: 'TikTok', icon: <TikTok size={15} /> },
                    { href: contactInfo.instagram, label: 'Instagram', icon: <Instagram size={15} /> },
                    { href: contactInfo.youtube, label: 'YouTube', icon: <Youtube size={15} /> },
                    { href: contactInfo.facebook, label: 'Facebook', icon: <Facebook size={15} /> },
                    { href: `mailto:${contactInfo.email}`, label: 'Email', icon: <Mail size={15} /> },
                  ].map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.href.startsWith('mailto:') ? undefined : '_blank'}
                      rel={item.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                      aria-label={item.label}
                      className="w-9 h-9 rounded-full border border-brand-cream/20 flex items-center justify-center text-brand-mist hover:text-brand-gold hover:border-brand-gold transition-colors"
                    >
                      {item.icon}
                    </a>
                  ))}
                </div>
                <span className="font-heading text-[10px] text-brand-muted tracking-widest uppercase">
                  Sri Lanka
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
