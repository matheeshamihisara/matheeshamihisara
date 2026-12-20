import { ArrowUpRight, Play } from 'lucide-react';
import { TikTok, Youtube } from '@/components/ui/Icons';
import { tiktokReels, contactInfo } from '@/data/content';
import { Reveal } from '@/components/ui/Reveal';

export function Reels() {
  return (
    <section
      id="reels"
      className="section-padding bg-brand-pine relative overflow-hidden border-y border-brand-cream/10"
      aria-labelledby="reels-heading"
    >
      {/* Ambient 3D sage-gold glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-[-8%] w-[460px] h-[460px] rounded-full bg-brand-pistachio/14 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-6%] w-[360px] h-[360px] rounded-full bg-brand-gold/10 blur-[110px]"
      />

      <div className="container-site relative z-10">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
          <Reveal>
            <div className="inline-flex items-center gap-2 text-brand-gold font-heading text-xs font-semibold tracking-[0.22em] uppercase mb-3">
              <Play size={12} className="fill-current" />
              <span>Featured Video Reels</span>
            </div>
            <h2
              id="reels-heading"
              className="font-display text-brand-cream gold-accent headline-3d"
              style={{ fontSize: 'clamp(2.8rem, 6vw, 5.2rem)', lineHeight: '0.94' }}
            >
              LATEST ON TIKTOK
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-wrap items-center gap-3">
            <a
              href={contactInfo.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-solid-gold py-3 px-5"
            >
              <TikTok size={15} />
              <span>Follow {contactInfo.tiktokHandle}</span>
            </a>
            <a
              href={contactInfo.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-cream py-3 px-5"
            >
              <Youtube size={15} />
              <span>YouTube</span>
            </a>
          </Reveal>
        </div>

        {/* 3D Vertical Cinema Frames */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
          {tiktokReels.map((reel, idx) => (
            <Reveal
              key={reel.id}
              delay={idx * 0.12}
              className="flex flex-col items-center"
            >
              {/* Layered 3D depth card frame (static during playback so iframe controls work cleanly) */}
              <div className="relative w-full max-w-[360px] group">
                {/* Offset pistachio depth backplane */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 rounded-[36px] bg-gradient-to-br from-brand-pistachio/35 to-brand-gold/25 border border-brand-cream/15 transition-transform duration-500 ${
                    idx === 0
                      ? 'translate-x-3 translate-y-3 group-hover:translate-x-4 group-hover:translate-y-4'
                      : '-translate-x-3 translate-y-3 group-hover:-translate-x-4 group-hover:translate-y-4'
                  }`}
                />

                {/* Foreground Glass Reel Frame */}
                <div className="relative rounded-[34px] bg-brand-deep/95 border border-brand-cream/20 p-3 depth-shadow">
                  {/* Minimal Top Notch Accent */}
                  <div className="flex items-center justify-between px-3 pb-2.5 pt-1">
                    <span className="inline-flex items-center gap-1.5 font-heading text-[10px] font-semibold tracking-[0.2em] uppercase text-brand-gold">
                      <TikTok size={12} />
                      {reel.label}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-brand-pistachio/70" />
                  </div>

                  {/* Official TikTok Embedded Player */}
                  <div className="relative w-full aspect-[9/16] rounded-[24px] overflow-hidden bg-black">
                    <iframe
                      src={reel.embedUrl}
                      title={`${reel.title} — Matheesha Mihisara on TikTok`}
                      className="w-full h-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; fullscreen; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      loading="lazy"
                    />
                  </div>

                  {/* Footer Metadata & External Link */}
                  <div className="pt-4 px-2 pb-1 flex items-end justify-between gap-3">
                    <div>
                      <h3 className="font-display text-brand-cream text-2xl tracking-wide leading-none">
                        {reel.title}
                      </h3>
                      <p className="font-body text-brand-mist text-xs mt-1 leading-relaxed">
                        {reel.subtitle}
                      </p>
                    </div>
                    <a
                      href={reel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-brand-gold hover:bg-brand-gold-bright text-brand-deep flex items-center justify-center flex-shrink-0 shadow-lg hover:scale-105 transition-all"
                      aria-label={`Open ${reel.title} on TikTok`}
                    >
                      <ArrowUpRight size={17} strokeWidth={2.3} />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Helpful Caption */}
        <p className="text-center font-body text-brand-mist/75 text-xs sm:text-sm mt-12">
          Videos stream directly via TikTok. If an embed is blocked by your browser settings, tap the{' '}
          <span className="text-brand-gold font-medium">gold arrow</span> to open it directly on TikTok.
        </p>
      </div>
    </section>
  );
}
