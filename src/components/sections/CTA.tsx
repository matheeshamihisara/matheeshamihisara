import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';

export function CTA() {
  return (
    <section
      className="relative overflow-hidden py-24 sm:py-32 hero-botanical-bg border-y border-brand-cream/12"
      aria-labelledby="cta-heading"
    >
      {/* Subtle 3D glowing ambient spheres */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 right-[15%] w-[320px] h-[320px] rounded-full bg-brand-gold/18 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 left-[12%] w-[360px] h-[360px] rounded-full bg-brand-pistachio/20 blur-[120px]"
      />

      <div className="container-site relative z-10 text-center">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-deep/45 border border-brand-cream/20 px-4 py-1.5 font-heading text-brand-gold text-[10px] sm:text-xs font-semibold tracking-[0.22em] uppercase mb-5">
            Ready to Create?
          </span>
        </Reveal>

        <Reveal delay={0.08}>
          <h2
            id="cta-heading"
            className="font-display text-brand-cream headline-3d mx-auto text-[clamp(3rem,8vw,6.8rem)] leading-[0.92]"
          >
            HAVE A STORY?
            <br />
            LET&apos;S FRAME IT <span className="text-brand-gold">BOLDLY.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.16} className="mt-6">
          <p className="font-body text-brand-cream/85 text-sm sm:text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            Book a portrait shoot, night visual session, custom poster design, or TikTok reel
            collaboration with Matheesha Mihisara.
          </p>
        </Reveal>

        <Reveal delay={0.24} className="mt-9 flex justify-center">
          <button
            onClick={() =>
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
            }
            className="btn-pill-gold text-sm py-2 pl-7 pr-2"
          >
            <span>Start Your Project</span>
            <span className="pill-arrow w-10 h-10">
              <ArrowRight size={17} strokeWidth={2.5} />
            </span>
          </button>
        </Reveal>
      </div>
    </section>
  );
}
