import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { processSteps } from '@/data/content';
import { Reveal } from '@/components/ui/Reveal';

function ProcessStep({
  step,
  index,
}: {
  step: (typeof processSteps)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      className="process-step relative depth-card rounded-3xl p-6 sm:p-8 overflow-hidden group"
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      <div
        className="process-number select-none text-7xl sm:text-8xl pointer-events-none"
        aria-hidden="true"
      >
        {step.number}
      </div>

      <div className="relative z-10">
        <div className="inline-flex items-center gap-2 rounded-full bg-brand-gold/15 border border-brand-gold/35 px-3 py-1 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
          <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-brand-gold font-medium">
            Step {step.number}
          </span>
        </div>

        <h3 className="font-display text-brand-cream text-3xl sm:text-4xl tracking-wide mb-2.5 group-hover:text-brand-gold transition-colors">
          {step.title}
        </h3>
        <p className="font-body text-brand-mist text-xs sm:text-sm leading-relaxed max-w-md">
          {step.description}
        </p>
      </div>
    </motion.div>
  );
}

export function Process() {
  return (
    <section
      id="process"
      className="section-padding bg-brand-deep relative"
      aria-labelledby="process-heading"
    >
      <div className="container-site">
        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-16 items-start">
          {/* Sticky Heading Column */}
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <p className="font-heading text-brand-gold text-xs font-semibold tracking-[0.24em] uppercase mb-3">
                How I Work
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h2
                id="process-heading"
                className="font-display text-brand-cream gold-accent headline-3d"
                style={{ fontSize: 'clamp(2.8rem, 6vw, 5.2rem)', lineHeight: '0.94' }}
              >
                CREATIVE
                <br />
                PROCESS
              </h2>
            </Reveal>
            <Reveal delay={0.16} className="mt-7">
              <p className="font-body text-brand-mist text-sm sm:text-base leading-relaxed max-w-sm">
                A clear, collaborative workflow from first conversation to final graded delivery —
                keeping every frame intentional and on schedule.
              </p>
            </Reveal>

            <Reveal delay={0.22} className="mt-10 grid grid-cols-2 gap-4 max-w-xs">
              {[
                { n: '04', l: 'Clear Stages' },
                { n: '100%', l: 'Original Craft' },
              ].map((stat) => (
                <div
                  key={stat.l}
                  className="bg-brand-forest/65 border border-brand-cream/12 rounded-2xl p-4"
                >
                  <div className="font-display text-brand-gold text-3xl leading-none">
                    {stat.n}
                  </div>
                  <div className="font-heading text-brand-mist text-[10px] tracking-[0.16em] uppercase mt-1.5">
                    {stat.l}
                  </div>
                </div>
              ))}
            </Reveal>
          </div>

          {/* Step Cards */}
          <div className="grid sm:grid-cols-2 gap-5">
            {processSteps.map((step, i) => (
              <ProcessStep key={step.number} step={step} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
