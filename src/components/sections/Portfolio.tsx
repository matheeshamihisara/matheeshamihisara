import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X, MessageCircle, Play, Layers } from 'lucide-react';
import { projects, type Project, type ProjectCategory, contactInfo } from '@/data/content';
import { Reveal } from '@/components/ui/Reveal';
import { Tilt3D } from '@/components/ui/Tilt3D';

const ALL = 'All';
const categories: (typeof ALL | ProjectCategory)[] = [
  ALL,
  'Photography',
  'Cinematography',
  'Graphic Design',
  'Cinematic Videos',
  'Digital Content',
];

function ProjectCard({ project, onClick }: { project: Project; onClick: () => void }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      <Tilt3D maxTilt={7} scaleOnHover={1.015} className="h-full rounded-2xl">
        <div
          className="relative group cursor-pointer aspect-[4/5] rounded-2xl border border-brand-cream/12 overflow-hidden bg-brand-forest depth-shadow select-none preserve-3d"
          onClick={onClick}
          tabIndex={0}
          role="button"
          aria-label={`View project: ${project.title}`}
          onKeyDown={(e) => e.key === 'Enter' && onClick()}
        >
          <img
            src={project.image}
            alt={project.title}
            className={`w-full h-full object-cover ${project.objectPosition ?? 'object-center'} transition-transform duration-700 ease-out group-hover:scale-105`}
            loading="lazy"
          />

          {/* Subtle gradient scrim for crisp typography */}
          <div
            className="absolute inset-0 bg-gradient-to-t from-brand-deep/95 via-brand-deep/30 to-transparent opacity-90 md:opacity-80 md:group-hover:opacity-95 transition-opacity duration-300"
            aria-hidden="true"
          />

          {/* Top Row Badges */}
          <div
            className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 z-20"
            style={{ transform: 'translateZ(26px)' }}
          >
            <span className="font-heading text-[10px] font-semibold tracking-[0.18em] uppercase text-brand-cream bg-brand-deep/78 backdrop-blur-md px-3 py-1.5 rounded-full border border-brand-cream/18">
              {project.category}
            </span>

            {project.youtubeId ? (
              <span className="w-9 h-9 rounded-full bg-brand-gold text-brand-deep flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <Play size={13} className="fill-current ml-0.5" />
              </span>
            ) : project.gallery && project.gallery.length > 1 ? (
              <span className="inline-flex items-center gap-1 font-mono text-[10px] text-brand-cream bg-brand-deep/78 backdrop-blur-md px-2.5 py-1 rounded-full border border-brand-gold/40">
                <Layers size={11} className="text-brand-gold" />
                {project.gallery.length}
              </span>
            ) : project.featured ? (
              <span className="w-2.5 h-2.5 rounded-full bg-brand-gold shadow-[0_0_12px_rgba(227,180,90,0.8)]" />
            ) : null}
          </div>

          {/* Floating Bottom Info Plane */}
          <div
            className="absolute bottom-0 left-0 right-0 z-20 p-5"
            style={{ transform: 'translateZ(30px)' }}
          >
            <p className="font-mono text-brand-gold text-[10px] tracking-[0.16em] uppercase mb-1">
              {project.year}
            </p>
            <h3 className="font-display text-brand-cream text-2xl sm:text-[1.7rem] tracking-wide leading-tight mb-1.5 group-hover:text-brand-gold transition-colors">
              {project.title}
            </h3>
            <p className="font-body text-brand-mist text-xs sm:text-sm leading-relaxed mb-3 line-clamp-2">
              {project.description}
            </p>
            <div className="inline-flex items-center gap-1.5 text-brand-gold font-heading text-[11px] font-semibold tracking-[0.14em] uppercase">
              <span>{project.youtubeId ? 'Watch Video' : 'Inspect Series'}</span>
              {project.youtubeId ? <Play size={12} className="fill-current" /> : <ArrowUpRight size={14} />}
            </div>
          </div>
        </div>
      </Tilt3D>
    </motion.div>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const [activeImage, setActiveImage] = useState(project.image);

  useEffect(() => {
    setActiveImage(project.image);
  }, [project]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const whatsappInquiryUrl = `${contactInfo.whatsappLink}?text=${encodeURIComponent(
    `Hello Matheesha! I'd love to discuss a project similar to "${project.title}" (${project.category}).`
  )}`;

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-0 sm:p-5"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div
        className="absolute inset-0 bg-brand-deep/90 backdrop-blur-md"
        onClick={onClose}
      />

      <motion.div
        className="relative w-full max-w-3xl bg-brand-forest border border-brand-cream/15 overflow-hidden max-h-[92vh] sm:max-h-[88vh] rounded-t-3xl sm:rounded-3xl flex flex-col shadow-2xl z-10"
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 40, scale: 0.96 }}
        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="sm:hidden w-12 h-1 bg-brand-cream/25 rounded-full mx-auto my-2.5 flex-shrink-0" />

        <button
          onClick={onClose}
          className="absolute top-3.5 right-3.5 z-30 bg-brand-deep/85 hover:bg-brand-gold text-brand-cream hover:text-brand-deep border border-brand-cream/20 p-2.5 rounded-full backdrop-blur-md transition-all"
          aria-label="Close project modal"
        >
          <X size={18} />
        </button>

        {/* Media Display */}
        <div className="relative aspect-[16/10] sm:aspect-video bg-brand-deep flex-shrink-0 overflow-hidden">
          {project.youtubeId ? (
            <iframe
              src={`https://www.youtube.com/embed/${project.youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
              title={project.title}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <img
              src={activeImage}
              alt={project.title}
              className="w-full h-full object-contain bg-brand-deep"
            />
          )}
        </div>

        {/* Details */}
        <div className="p-5 sm:p-7 overflow-y-auto space-y-5">
          <div>
            <p className="font-heading text-brand-gold text-[11px] tracking-[0.2em] uppercase font-semibold mb-1.5">
              {project.category} · {project.year}
            </p>
            <h2 className="font-display text-brand-cream text-3xl sm:text-4xl tracking-wide leading-tight">
              {project.title}
            </h2>
          </div>

          {project.youtubeId && (
            <a
              href={`https://youtube.com/shorts/${project.youtubeId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-heading font-semibold text-brand-gold hover:text-brand-cream uppercase tracking-wider bg-brand-deep/60 border border-brand-gold/30 px-4 py-2 rounded-full"
            >
              <Play size={12} className="fill-current" />
              <span>Watch on YouTube Shorts</span>
              <ArrowUpRight size={13} />
            </a>
          )}

          {project.gallery && project.gallery.length > 1 && (
            <div className="space-y-2">
              <p className="font-heading text-[10px] text-brand-pistachio uppercase tracking-[0.2em] font-semibold">
                Gallery Frames ({project.gallery.length})
              </p>
              <div className="flex items-center gap-3 overflow-x-auto pb-1">
                {project.gallery.map((imgUrl, idx) => (
                  <button
                    key={imgUrl}
                    onClick={() => setActiveImage(imgUrl)}
                    className={`relative w-16 h-20 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 ${
                      activeImage === imgUrl
                        ? 'border-brand-gold ring-2 ring-brand-gold/35 scale-105'
                        : 'border-brand-cream/15 opacity-65 hover:opacity-100'
                    }`}
                    aria-label={`Switch to frame ${idx + 1}`}
                  >
                    <img src={imgUrl} alt="" className="w-full h-full object-cover object-top" />
                  </button>
                ))}
              </div>
            </div>
          )}

          <p className="font-body text-brand-mist text-sm sm:text-base leading-relaxed">
            {project.fullDescription}
          </p>

          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="font-heading text-[10px] tracking-wider uppercase text-brand-pistachio bg-brand-deep/65 border border-brand-cream/12 px-3 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="pt-4 border-t border-brand-cream/12 flex flex-col sm:flex-row gap-3">
            <a
              href={whatsappInquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-solid-gold w-full py-3.5"
            >
              <MessageCircle size={15} className="fill-current" />
              <span>Book Similar Project on WhatsApp</span>
            </a>
            <button onClick={onClose} className="btn-outline-cream py-3.5 sm:w-auto">
              Close
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Portfolio() {
  const [active, setActive] = useState<typeof ALL | ProjectCategory>(ALL);
  const [selected, setSelected] = useState<Project | null>(null);

  const filtered = active === ALL ? projects : projects.filter((p) => p.category === active);

  return (
    <section
      id="portfolio"
      className="section-padding bg-brand-deep relative"
      aria-labelledby="portfolio-heading"
    >
      <div className="container-site">
        {/* Heading Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <Reveal>
            <p className="font-heading text-brand-gold text-xs font-semibold tracking-[0.24em] uppercase mb-3">
              Selected Visuals
            </p>
            <h2
              id="portfolio-heading"
              className="font-display text-brand-cream gold-accent headline-3d"
              style={{ fontSize: 'clamp(2.8rem, 6vw, 5.2rem)', lineHeight: '0.94' }}
            >
              PORTFOLIO GALLERY
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="font-body text-brand-mist text-sm sm:text-base max-w-md leading-relaxed">
              Every frame below is original work — spanning Colombo night scenes, editorial
              portraits, literary shoots, cultural sessions, and custom poster edits.
            </p>
          </Reveal>
        </div>

        {/* Category Filter Pills */}
        <Reveal delay={0.12} className="mb-9 sm:mb-12 -mx-4 px-4 sm:mx-0 sm:px-0">
          <div
            className="flex items-center gap-2.5 overflow-x-auto pb-2 sm:pb-0 sm:flex-wrap hide-scrollbar"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                role="tab"
                aria-selected={active === cat}
                onClick={() => setActive(cat)}
                className={`font-heading text-[11px] font-semibold tracking-[0.14em] uppercase px-4 py-2.5 rounded-full border whitespace-nowrap transition-all duration-200 flex-shrink-0 ${
                  active === cat
                    ? 'bg-brand-gold border-brand-gold text-brand-deep shadow-[0_8px_22px_-6px_rgba(227,180,90,0.5)]'
                    : 'border-brand-cream/15 bg-brand-forest/55 text-brand-mist hover:border-brand-gold/60 hover:text-brand-cream'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </Reveal>

        {/* 3D Cards Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onClick={() => setSelected(project)}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
}
