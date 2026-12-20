import { ArrowUp, Mail } from 'lucide-react';
import { BrandMark, TikTok, Instagram, Youtube, Facebook } from '@/components/ui/Icons';
import { navLinks, contactInfo } from '@/data/content';

export function Footer() {
  const year = new Date().getFullYear();

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer
      className="bg-brand-deep border-t border-brand-cream/10 pb-[calc(2rem+env(safe-area-inset-bottom,0px))]"
      role="contentinfo"
    >
      <div className="container-site py-14 sm:py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-[1.2fr_auto_auto] gap-10 md:gap-20">
          {/* Brand */}
          <div>
            <button
              onClick={scrollTop}
              className="flex items-center gap-3 group mb-5 text-left"
              aria-label="Matheesha Mihisara — back to top"
            >
              <div className="transition-transform duration-300 group-hover:scale-105">
                <BrandMark size={42} />
              </div>
              <div className="leading-none">
                <span className="block font-display text-2xl sm:text-3xl tracking-[0.14em] text-brand-cream group-hover:text-brand-gold transition-colors">
                  MATHEESHA MIHISARA
                </span>
                <span className="block font-heading text-[10px] tracking-[0.24em] uppercase text-brand-pistachio mt-0.5">
                  Photography · Filmmaking · Design
                </span>
              </div>
            </button>

            <p className="font-body text-brand-mist/85 text-xs sm:text-sm leading-relaxed max-w-sm mb-6">
              Visual storyteller based in Sri Lanka — creating atmospheric portraits, Colombo
              night photography, cinematic TikTok reels, and bold poster design.
            </p>

            <div className="flex flex-wrap gap-2.5">
              {[
                { href: contactInfo.tiktok, label: 'TikTok', icon: <TikTok size={16} /> },
                { href: contactInfo.instagram, label: 'Instagram', icon: <Instagram size={16} /> },
                { href: contactInfo.youtube, label: 'YouTube', icon: <Youtube size={16} /> },
                { href: contactInfo.facebook, label: 'Facebook', icon: <Facebook size={16} /> },
                { href: `mailto:${contactInfo.email}`, label: 'Email', icon: <Mail size={16} /> },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel={social.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                  className="w-10 h-10 rounded-full border border-brand-cream/18 bg-brand-forest/60 flex items-center justify-center text-brand-mist hover:border-brand-gold hover:text-brand-gold hover:-translate-y-0.5 transition-all"
                  aria-label={`Matheesha Mihisara on ${social.label}`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="font-heading text-brand-gold text-xs font-semibold tracking-[0.18em] uppercase mb-5">
              Explore
            </p>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="font-body text-brand-mist text-xs sm:text-sm hover:text-brand-gold py-0.5 transition-colors block w-full text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Craft */}
          <div>
            <p className="font-heading text-brand-gold text-xs font-semibold tracking-[0.18em] uppercase mb-5">
              Services
            </p>
            <ul className="space-y-2.5">
              {[
                'Photography',
                'Cinematography',
                'Video Editing',
                'Poster & Graphic Design',
                'TikTok & Reels',
                'AI Concept Visuals',
              ].map((s) => (
                <li key={s}>
                  <button
                    onClick={() => scrollTo('#services')}
                    className="font-body text-brand-mist text-xs sm:text-sm hover:text-brand-gold py-0.5 transition-colors block w-full text-left"
                  >
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-brand-cream/10">
        <div className="container-site py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-brand-muted text-xs text-center sm:text-left">
            © {year}{' '}
            <span className="text-brand-cream font-medium">Matheesha Mihisara</span>.
            All visuals &amp; stories crafted in Sri Lanka.
          </p>

          <button
            onClick={scrollTop}
            className="flex items-center gap-2.5 font-heading text-brand-mist text-[11px] tracking-[0.16em] uppercase hover:text-brand-gold transition-colors group"
            aria-label="Back to top"
          >
            <span>Back to Top</span>
            <span className="w-8 h-8 rounded-full border border-brand-cream/20 group-hover:border-brand-gold group-hover:bg-brand-gold group-hover:text-brand-deep flex items-center justify-center transition-all">
              <ArrowUp size={13} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
