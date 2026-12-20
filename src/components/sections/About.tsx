import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { TikTok, Instagram, Youtube, Facebook } from '@/components/ui/Icons';
import { Reveal } from '@/components/ui/Reveal';
import { Tilt3D } from '@/components/ui/Tilt3D';
import { creatorInfo, contactInfo } from '@/data/content';

export function About() {
  return (
    <section
      id="about"
      className="section-padding bg-brand-pine relative overflow-hidden border-t border-brand-cream/10"
      aria-labelledby="about-heading"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/3 w-[380px] h-[380px] rounded-full bg-brand-sage/20 blur-[120px]"
      />

      <div className="container-site relative z-10">
        <div className="grid lg:grid-cols-[0.92fr_1.08fr] gap-12 lg:gap-20 items-center">
          {/* Left — 3D Layered Creator Portrait Showcase */}
          <Reveal direction="left" className="relative order-2 lg:order-1 pb-6 sm:pb-0">
            <div className="relative max-w-md mx-auto lg:mx-0">
              {/* Secondary floating depth portrait behind main card */}
              <motion.div
                className="hidden sm:block absolute -right-10 -bottom-8 w-36 aspect-[3/4] rounded-2xl overflow-hidden border-2 border-brand-gold/50 shadow-2xl z-20"
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 5.5, ease: 'easeInOut' }}
              >
                <img
                  src={`${import.meta.env.BASE_URL}matheesha-hero-portrait.jpg`}
                  alt="Matheesha Mihisara studio portrait"
                  className="w-full h-full object-cover object-top"
                />
              </motion.div>

              <Tilt3D maxTilt={8} scaleOnHover={1.015} className="rounded-tl-[96px] rounded-tr-[28px] rounded-b-[28px]">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-tl-[96px] rounded-tr-[28px] rounded-b-[28px] border border-brand-cream/20 depth-shadow bg-brand-deep preserve-3d">
                  <img
                    src={`${import.meta.env.BASE_URL}matheesha-suit-portrait.jpg`}
                    alt="Matheesha Mihisara — Photographer, Filmmaker and Visual Designer"
                    className="w-full h-full object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-brand-deep/92 via-brand-deep/20 to-transparent"
                  />
                  <div
                    className="absolute bottom-0 left-0 right-0 p-6 sm:p-7 sm:pr-32"
                    style={{ transform: 'translateZ(26px)' }}
                  >
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="w-2 h-2 rounded-full bg-brand-gold animate-pulse" />
                      <p className="font-heading text-brand-gold text-[10px] tracking-[0.22em] uppercase font-bold">
                        Creator &amp; Director
                      </p>
                    </div>
                    <h3 className="font-display text-brand-cream text-3xl tracking-wide leading-none mb-1.5">
                      {creatorInfo.name}
                    </h3>
                    <p className="font-heading text-brand-mist text-[10px] sm:text-[11px] tracking-[0.14em] uppercase leading-snug">
                      {creatorInfo.role}
                    </p>
                  </div>
                </div>
              </Tilt3D>

              {/* Floating SL Stamp */}
              <motion.div
                className="absolute -top-4 -left-3 sm:-left-6 bg-brand-gold text-brand-deep px-4 py-3 rounded-2xl shadow-2xl z-20"
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
              >
                <div className="font-display text-2xl sm:text-3xl leading-none">SL</div>
                <div className="font-heading text-[9px] font-bold tracking-[0.18em] uppercase mt-0.5">
                  Sri Lanka
                </div>
              </motion.div>
            </div>
          </Reveal>

          {/* Right — Authentic Story & Socials */}
          <div className="order-1 lg:order-2">
            <Reveal>
              <div className="inline-flex items-center gap-2 text-brand-gold font-heading text-xs font-semibold tracking-[0.24em] uppercase mb-3">
                <Sparkles size={13} />
                <span>About Me</span>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <h2
                id="about-heading"
                className="font-display text-brand-cream gold-accent headline-3d"
                style={{ fontSize: 'clamp(2.8rem, 6vw, 5.1rem)', lineHeight: '0.94' }}
              >
                THE VISION BEHIND
                <br />
                <span className="text-brand-gold">MATHEESHA MIHISARA.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.14} className="mt-7">
              <div className="bg-brand-deep/55 border-l-4 border-brand-gold p-4 sm:p-5 rounded-r-2xl backdrop-blur-sm">
                <p className="font-heading text-brand-cream text-sm sm:text-base md:text-lg font-medium leading-relaxed">
                  &ldquo;I&apos;m <span className="text-brand-gold font-bold">Matheesha Mihisara</span> — a
                  visual creator focused on turning raw moments into timeless photography, cinematic reels, and bold design.&rdquo;
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.18} className="mt-6">
              <div className="space-y-4 font-body text-brand-mist text-sm sm:text-base leading-relaxed">
                <p>
                  From candid night stories on Colombo streets and moody woodland portraits to
                  layered Japanese-inspired poster artwork and short-form TikTok films, every
                  project is built around emotion, atmosphere, and clean visual pacing.
                </p>
                <p>
                  I constantly experiment with color grading, typography, filmmaking, and modern
                  AI-assisted creative tools — combining classic storytelling with fresh digital
                  craft so every client and collaborator walks away with visuals that stand out.
                </p>
              </div>
            </Reveal>

            {/* Skill Chips */}
            <Reveal delay={0.22} className="mt-6 flex flex-wrap gap-2">
              {creatorInfo.skills.map((skill) => (
                <span
                  key={skill}
                  className="font-heading text-[10px] sm:text-[11px] font-semibold tracking-[0.14em] uppercase text-brand-pistachio bg-brand-deep/65 border border-brand-cream/15 px-3.5 py-1.5 rounded-full"
                >
                  {skill}
                </span>
              ))}
            </Reveal>

            {/* Philosophy Banner */}
            <Reveal delay={0.26} className="mt-7">
              <div className="depth-card rounded-2xl p-5">
                <p className="font-heading text-brand-gold text-[10px] tracking-[0.22em] uppercase font-semibold mb-1">
                  Creative Motto
                </p>
                <p className="font-display text-brand-cream text-2xl sm:text-3xl tracking-wide leading-tight">
                  {creatorInfo.motto}
                </p>
              </div>
            </Reveal>

            {/* Actions */}
            <Reveal delay={0.3} className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                onClick={() =>
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="btn-pill-gold"
              >
                <span>Work With Me</span>
                <span className="pill-arrow">
                  <ArrowRight size={15} strokeWidth={2.5} />
                </span>
              </button>

              <div className="flex items-center gap-2">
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
                    aria-label={social.label}
                    className="w-10 h-10 rounded-full border border-brand-cream/20 bg-brand-deep/55 flex items-center justify-center text-brand-mist hover:bg-brand-gold hover:border-brand-gold hover:text-brand-deep transition-all"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
