import { motion } from 'framer-motion';
import { ArrowRight, ArrowDown, Play, Camera, Sparkles } from 'lucide-react';
import { Tilt3D } from '@/components/ui/Tilt3D';
import { TikTok, Instagram, Youtube, Facebook } from '@/components/ui/Icons';
import { contactInfo, creatorInfo } from '@/data/content';

export function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between hero-botanical-bg overflow-hidden pt-20 sm:pt-24"
      aria-label="Hero — Matheesha Mihisara"
    >
      {/* Subtle 3D Ambient Depth Orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-[18%] w-[380px] h-[380px] rounded-full bg-brand-gold/12 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 right-[12%] w-[440px] h-[440px] rounded-full bg-brand-pistachio/20 blur-[120px]"
      />

      {/* Main Split Editorial Grid */}
      <div className="container-site relative z-20 flex-1 flex items-center py-8 sm:py-12 lg:py-14">
        <div className="grid lg:grid-cols-[1.08fr_0.92fr] gap-10 lg:gap-12 items-center w-full">
          {/* Left Column — Editorial Headline & CTA */}
          <div className="order-1 text-left">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, delay: 0.12 }}
              className="inline-flex items-center gap-2.5 rounded-full bg-brand-deep/45 border border-brand-cream/20 backdrop-blur-md px-4 py-1.5 mb-5 sm:mb-7"
            >
              <span className="w-2 h-2 rounded-full bg-brand-gold animate-pulse" />
              <span className="font-heading text-[10px] sm:text-[11px] font-semibold tracking-[0.2em] uppercase text-brand-cream/90">
                Photography · Filmmaking · Design
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 34 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-brand-cream headline-3d leading-[0.88] tracking-[0.02em] mb-5 sm:mb-7 text-[clamp(3.6rem,10.5vw,8.4rem)]"
            >
              MATHEESHA
              <br />
              <span className="text-brand-gold">MIHISARA</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="font-body text-brand-cream/85 text-sm sm:text-base md:text-lg max-w-lg leading-relaxed mb-7 sm:mb-9"
            >
              {creatorInfo.tagline} Crafting editorial portraits, Colombo night frames,
              TikTok cinematic reels, and bold poster artwork from Sri Lanka.
            </motion.p>

            {/* Sample-Inspired Pill CTA Row */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.48 }}
              className="flex flex-wrap items-center gap-3.5 sm:gap-4"
            >
              <button
                onClick={() => scrollTo('portfolio')}
                className="btn-pill-gold"
              >
                <span>Explore Work</span>
                <span className="pill-arrow">
                  <ArrowRight size={16} strokeWidth={2.5} />
                </span>
              </button>

              <button
                onClick={() => scrollTo('reels')}
                className="btn-outline-cream py-3 px-6"
              >
                <Play size={13} className="fill-current text-brand-gold" />
                <span>Watch Reels</span>
              </button>
            </motion.div>

            {/* Compact Stats Row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.65 }}
              className="grid grid-cols-3 gap-4 sm:gap-8 mt-10 sm:mt-12 max-w-md pt-6 border-t border-brand-cream/15"
            >
              {[
                { value: '15+', label: 'Real Projects' },
                { value: '6', label: 'Disciplines' },
                { value: 'SL', label: 'Sri Lanka' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="font-display text-brand-cream text-2xl sm:text-3xl tracking-wide leading-none">
                    {stat.value}
                  </div>
                  <div className="font-heading text-brand-pistachio text-[10px] tracking-[0.16em] uppercase mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column — 3D Arched Editorial Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="order-2 relative flex items-center justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[360px] sm:max-w-[420px] lg:max-w-[445px]">
              {/* Slow orbiting 3D wireframe ring behind portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute -inset-7 rounded-full border border-dashed border-brand-gold/30 animate-orbit-slow"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute -right-4 top-12 w-24 h-24 rounded-full bg-brand-gold/20 blur-2xl"
              />

              <Tilt3D maxTilt={10} scaleOnHover={1.02} className="rounded-tl-[130px] rounded-tr-[28px] rounded-b-[28px]">
                {/* Soft pistachio architectural arch panel (echoing Cactus sample) */}
                <div className="relative pt-5 pl-5 pb-3 pr-3 sm:pt-7 sm:pl-7 rounded-tl-[130px] rounded-tr-[28px] rounded-b-[28px] bg-gradient-to-br from-brand-pistachio/95 via-[#9fb88f]/90 to-[#75936d]/90 depth-shadow preserve-3d">
                  {/* Inner arched image plane elevated on Z-axis */}
                  <div
                    className="relative z-10 aspect-[3/4] w-full overflow-hidden rounded-tl-[112px] rounded-tr-[22px] rounded-b-[22px] bg-brand-deep shadow-[0_28px_50px_-14px_rgba(12,24,20,0.6)] border border-white/25"
                    style={{ transform: 'translateZ(20px)' }}
                  >
                    <img
                      src={`${import.meta.env.BASE_URL}matheesha-hero-portrait.jpg`}
                      alt="Matheesha Mihisara — Photographer, Filmmaker and Visual Designer"
                      className="w-full h-full object-cover object-top"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-brand-deep/75 via-transparent to-transparent"
                    />
                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                      <div>
                        <p className="font-heading text-[10px] tracking-[0.22em] uppercase text-brand-gold font-semibold">
                          Visual Director
                        </p>
                        <p className="font-display text-brand-cream text-2xl tracking-wider leading-none mt-0.5">
                          Matheesha Mihisara
                        </p>
                      </div>
                      <span className="w-9 h-9 rounded-full bg-brand-gold text-brand-deep flex items-center justify-center flex-shrink-0 shadow-lg">
                        <Camera size={16} />
                      </span>
                    </div>
                  </div>
                </div>
              </Tilt3D>

              {/* Floating 3D Badge — Top Right (outside preserve-3d so it never clips behind) */}
              <motion.div
                className="hidden sm:flex items-center gap-2 absolute -top-3 -right-4 z-30 bg-brand-deep/92 border border-brand-gold/45 backdrop-blur-md text-brand-cream px-3.5 py-2 rounded-full shadow-2xl"
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
              >
                <Sparkles size={13} className="text-brand-gold" />
                <span className="font-heading text-[10px] font-semibold tracking-[0.16em] uppercase">
                  Available for Shoots
                </span>
              </motion.div>

              {/* Floating 3D Mini Card — Bottom Left (always cleanly above arch frame) */}
              <motion.button
                type="button"
                onClick={() => scrollTo('portfolio')}
                className="hidden sm:flex items-center gap-3 absolute -left-10 bottom-20 z-30 bg-brand-deep/95 hover:bg-brand-forest border border-brand-cream/25 backdrop-blur-md px-3.5 py-2.5 rounded-2xl shadow-2xl text-left transition-colors"
                animate={{ y: [0, 7, 0] }}
                transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
                aria-label="View Sakura poster project"
              >
                <img
                  src={`${import.meta.env.BASE_URL}sakura-poster-edit.jpg`}
                  alt=""
                  className="w-10 h-12 rounded-lg object-cover object-top flex-shrink-0"
                />
                <div className="pr-1">
                  <p className="font-heading text-[9px] tracking-[0.18em] uppercase text-brand-gold font-bold">
                    Featured Edit
                  </p>
                  <p className="font-heading text-xs text-brand-cream font-semibold leading-tight">
                    Sakura Poster
                  </p>
                  <p className="font-mono text-[10px] text-brand-mist">2026 Series</p>
                </div>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Split Editorial Bar (directly inspired by web sample) */}
      <div className="relative z-20 w-full mt-4 border-t border-brand-cream/10 bg-brand-deep/75 backdrop-blur-md">
        <div className="container-site">
          <div className="grid grid-cols-1 md:grid-cols-[auto_1fr_auto] items-stretch gap-5 md:gap-8">
            {/* Warm Gold Scroll Tab */}
            <button
              onClick={() => scrollTo('reels')}
              className="flex items-center gap-4 bg-brand-gold hover:bg-brand-gold-bright text-brand-deep px-5 py-4 md:rounded-tr-[28px] -mx-5 sm:-mx-7 md:mx-0 md:ml-[-1.5rem] lg:ml-[-2.5rem] lg:pl-10 transition-colors group"
              aria-label="Jump to latest TikTok reels"
            >
              <img
                src={`${import.meta.env.BASE_URL}colombo-light-trails.jpg`}
                alt=""
                className="w-11 h-11 rounded-xl object-cover shadow-md border border-brand-deep/15"
              />
              <div className="text-left">
                <p className="font-heading text-[10px] font-bold tracking-[0.2em] uppercase opacity-80">
                  Latest Motion
                </p>
                <p className="font-display text-xl tracking-wider leading-none flex items-center gap-1.5 mt-0.5">
                  Watch TikTok Reels
                  <ArrowDown size={15} className="group-hover:translate-y-0.5 transition-transform" />
                </p>
              </div>
            </button>

            {/* Center Editorial Micro-Notes */}
            <div className="hidden md:grid grid-cols-2 gap-8 items-center py-4">
              <p className="font-body text-brand-mist text-xs leading-relaxed">
                Editorial portraits, Colombo street nights, and cultural storytelling graded with cinematic warmth.
              </p>
              <p className="font-body text-brand-mist text-xs leading-relaxed">
                Vertical TikTok reels, poster artwork, and bold graphic direction tailored for modern creators.
              </p>
            </div>

            {/* Right Social Icon Circles */}
            <div className="flex items-center justify-center md:justify-end gap-2.5 py-3 md:py-4">
              {[
                { href: contactInfo.tiktok, label: 'TikTok', icon: <TikTok size={15} /> },
                { href: contactInfo.instagram, label: 'Instagram', icon: <Instagram size={15} /> },
                { href: contactInfo.youtube, label: 'YouTube', icon: <Youtube size={15} /> },
                { href: contactInfo.facebook, label: 'Facebook', icon: <Facebook size={15} /> },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow Matheesha Mihisara on ${social.label}`}
                  className="w-9 h-9 rounded-full border border-brand-cream/30 flex items-center justify-center text-brand-cream/85 hover:bg-brand-gold hover:border-brand-gold hover:text-brand-deep transition-all"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
