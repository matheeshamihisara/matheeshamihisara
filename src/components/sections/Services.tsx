import {
  Camera,
  Film,
  Sliders,
  Palette,
  Clapperboard,
  Sparkles,
  ArrowUpRight,
  MessageCircle,
} from 'lucide-react';
import { services, contactInfo, type Service } from '@/data/content';
import { Reveal } from '@/components/ui/Reveal';
import { Tilt3D } from '@/components/ui/Tilt3D';

const serviceIcons: Record<Service['iconKey'], React.ReactNode> = {
  camera: <Camera size={22} />,
  film: <Film size={22} />,
  sliders: <Sliders size={22} />,
  palette: <Palette size={22} />,
  clapperboard: <Clapperboard size={22} />,
  sparkles: <Sparkles size={22} />,
};

export function Services() {
  return (
    <section
      id="services"
      className="section-padding bg-brand-deep relative overflow-hidden"
      aria-labelledby="services-heading"
    >
      {/* Marquee Ticker */}
      <div
        className="overflow-hidden border-y border-brand-cream/10 bg-brand-forest/45 py-3.5 sm:py-4 mb-14 sm:mb-20"
        aria-hidden="true"
      >
        <div className="marquee-track">
          {Array(4)
            .fill([
              'Photography',
              'Cinematography',
              'Poster Design',
              'TikTok Reels',
              'Color Grading',
              'AI Visuals',
            ])
            .flat()
            .map((label, i) => (
              <span
                key={i}
                className="font-display text-brand-pistachio/25 text-3xl sm:text-5xl tracking-[0.12em] mx-5 sm:mx-8 whitespace-nowrap flex items-center gap-5 sm:gap-8"
              >
                {label}
                <span className="w-2 h-2 rounded-full bg-brand-gold/45 inline-block" />
              </span>
            ))}
        </div>
      </div>

      <div className="container-site">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <Reveal>
            <p className="font-heading text-brand-gold text-xs font-semibold tracking-[0.24em] uppercase mb-3">
              What I Offer
            </p>
            <h2
              id="services-heading"
              className="font-display text-brand-cream gold-accent headline-3d"
              style={{ fontSize: 'clamp(2.8rem, 6vw, 5.2rem)', lineHeight: '0.94' }}
            >
              CREATIVE SERVICES
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="font-body text-brand-mist text-sm sm:text-base leading-relaxed max-w-md">
              From a single portrait session or stylized poster to full vertical reels and
              brand visuals — crafted end-to-end with mood and precision.
            </p>
          </Reveal>
        </div>

        {/* 3D Tilt Glass Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {services.map((service, idx) => {
            const whatsappServiceUrl = `${contactInfo.whatsappLink}?text=${encodeURIComponent(
              `Hello Matheesha! I would like to enquire about your "${service.title}" services.`
            )}`;

            return (
              <Reveal key={service.id} delay={idx * 0.06} className="h-full">
                <Tilt3D maxTilt={7} scaleOnHover={1.015} className="h-full rounded-3xl">
                  <div className="depth-card h-full rounded-3xl p-6 sm:p-8 flex flex-col justify-between group relative overflow-hidden preserve-3d">
                    {/* Subtle Corner Accent */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-12 -right-12 w-32 h-32 rounded-full bg-brand-pistachio/10 group-hover:bg-brand-gold/15 blur-2xl transition-colors duration-500"
                    />

                    <div className="relative z-10" style={{ transform: 'translateZ(20px)' }}>
                      <div className="w-12 h-12 rounded-2xl bg-brand-gold/15 border border-brand-gold/35 text-brand-gold flex items-center justify-center mb-6 group-hover:bg-brand-gold group-hover:text-brand-deep transition-all duration-300 shadow-lg">
                        {serviceIcons[service.iconKey]}
                      </div>

                      <h3 className="font-heading text-brand-cream font-bold text-lg mb-2.5 leading-snug group-hover:text-brand-gold transition-colors">
                        {service.title}
                      </h3>

                      <p className="font-body text-brand-mist text-xs sm:text-sm leading-relaxed mb-5">
                        {service.description}
                      </p>

                      <ul className="space-y-2 mb-6">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-center gap-2.5">
                            <span
                              className="w-1.5 h-1.5 rounded-full bg-brand-gold flex-shrink-0"
                              aria-hidden="true"
                            />
                            <span className="font-body text-brand-cream/80 text-xs">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div
                      className="relative z-10 pt-4 border-t border-brand-cream/10 flex items-center justify-between gap-2"
                      style={{ transform: 'translateZ(16px)' }}
                    >
                      <button
                        onClick={() =>
                          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                        }
                        className="inline-flex items-center gap-1 text-brand-cream hover:text-brand-gold font-heading text-xs font-semibold tracking-wider uppercase transition-colors"
                      >
                        <span>Enquire</span>
                        <ArrowUpRight size={13} />
                      </button>

                      <a
                        href={whatsappServiceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-brand-gold hover:bg-brand-gold hover:text-brand-deep font-heading text-[11px] font-semibold tracking-wider uppercase bg-brand-gold/10 px-3 py-1.5 rounded-full border border-brand-gold/30 transition-all"
                        aria-label={`WhatsApp Matheesha about ${service.title}`}
                      >
                        <MessageCircle size={12} className="fill-current" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </Tilt3D>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
