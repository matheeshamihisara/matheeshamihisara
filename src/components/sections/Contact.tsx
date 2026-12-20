import { useState, useId } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MessageCircle, MapPin, ArrowUpRight, CheckCircle, Phone } from 'lucide-react';
import { TikTok, Instagram, Youtube, Facebook } from '@/components/ui/Icons';
import { contactInfo } from '@/data/content';
import { Reveal } from '@/components/ui/Reveal';

type FormState = 'idle' | 'submitting' | 'success';

interface FormData {
  name: string;
  email: string;
  projectType: string;
  budget: string;
  deadline: string;
  message: string;
}

const PROJECT_TYPES = [
  'Portrait / Outdoor Photography',
  'Night Street / Event Shoot',
  'Cinematography & Video Production',
  'TikTok / Reels / Video Editing',
  'Poster & Graphic Design',
  'AI & Concept Visuals',
  'Multiple Services',
  'Other / Not Sure',
];

const BUDGETS = [
  'Under LKR 50,000',
  'LKR 50,000 – 150,000',
  'LKR 150,000 – 500,000',
  'LKR 500,000+',
  "Let's discuss",
];

function FormField({
  label,
  id,
  error,
  children,
  required,
}: {
  label: string;
  id: string;
  error?: string;
  children: React.ReactNode;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="form-label">
        {label}
        {required && (
          <span className="text-brand-gold ml-1" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <p className="mt-1.5 text-brand-gold text-xs font-body" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export function Contact() {
  const formId = useId();
  const [formState, setFormState] = useState<FormState>('idle');
  const [data, setData] = useState<FormData>({
    name: '',
    email: '',
    projectType: '',
    budget: '',
    deadline: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});

  const validate = (): boolean => {
    const e: Partial<FormData> = {};
    if (!data.name.trim()) e.name = 'Name is required.';
    if (!data.email.trim()) e.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
      e.email = 'Please enter a valid email.';
    if (!data.projectType) e.projectType = 'Please select a service.';
    if (!data.message.trim()) e.message = 'Please describe your project.';
    else if (data.message.trim().length < 15)
      e.message = 'Please write at least 15 characters.';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const lines = [
      '*New Project Enquiry — Matheesha Mihisara*',
      '',
      `*Name:* ${data.name.trim()}`,
      `*Email:* ${data.email.trim()}`,
      `*Service:* ${data.projectType}`,
      data.budget ? `*Estimated Budget:* ${data.budget}` : null,
      data.deadline ? `*Deadline:* ${data.deadline.trim()}` : null,
      '',
      '*Project Details:*',
      data.message.trim(),
    ].filter(Boolean);

    const whatsappUrl = `${contactInfo.whatsappLink}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setFormState('success');
  };

  const update =
    (key: keyof FormData) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setData((p) => ({ ...p, [key]: e.target.value }));
      if (errors[key]) setErrors((p) => ({ ...p, [key]: undefined }));
    };

  const isSubmitting = formState === 'submitting';

  return (
    <section
      id="contact"
      className="section-padding bg-brand-forest relative"
      aria-labelledby="contact-heading"
    >
      <div className="container-site">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <Reveal>
            <p className="font-heading text-brand-gold text-xs font-semibold tracking-[0.24em] uppercase mb-3">
              Get In Touch
            </p>
            <h2
              id="contact-heading"
              className="font-display text-brand-cream gold-accent headline-3d"
              style={{ fontSize: 'clamp(2.8rem, 6vw, 5.2rem)', lineHeight: '0.94' }}
            >
              START A PROJECT
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="font-body text-brand-mist text-sm sm:text-base leading-relaxed max-w-md">
              Share your idea, shoot date, or design brief — I&apos;ll reply quickly to plan mood,
              pricing, and delivery.
            </p>
          </Reveal>
        </div>

        <div className="grid lg:grid-cols-[1fr_390px] gap-10 lg:gap-14">
          {/* Enquiry Form */}
          <Reveal>
            <div className="depth-card rounded-3xl p-6 sm:p-8">
              <AnimatePresence mode="wait">
                {formState === 'success' ? (
                  <motion.div
                    key="success"
                    className="flex flex-col items-center justify-center text-center py-14 sm:py-16"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <div className="w-16 h-16 rounded-full bg-brand-gold/15 border border-brand-gold/40 flex items-center justify-center mb-5">
                      <CheckCircle size={34} className="text-brand-gold" />
                    </div>
                    <h3 className="font-display text-brand-cream text-3xl mb-3">
                      Enquiry Prepared!
                    </h3>
                    <p className="font-body text-brand-mist max-w-sm text-sm sm:text-base mb-6 leading-relaxed">
                      Your message is ready inside WhatsApp ({contactInfo.whatsapp}). Looking
                      forward to collaborating with you!
                    </p>
                    <button
                      onClick={() => setFormState('idle')}
                      className="btn-outline-cream py-3 px-6"
                    >
                      Send Another Enquiry
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    noValidate
                    aria-label="Project enquiry form"
                    className="space-y-5"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <div className="bg-brand-deep/65 border border-brand-pistachio/30 px-4 py-3.5 rounded-2xl flex items-start sm:items-center gap-3">
                      <MessageCircle
                        size={18}
                        className="text-brand-gold flex-shrink-0 mt-0.5 sm:mt-0"
                      />
                      <p className="font-body text-brand-mist text-xs sm:text-sm leading-relaxed">
                        Submit කළ සැණින් ඔබගේ විස්තර සමඟ{' '}
                        <strong className="text-brand-cream">
                          WhatsApp ({contactInfo.whatsapp})
                        </strong>{' '}
                        chat එක කෙලින්ම විවෘත වේ.
                      </p>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
                      <FormField label="Your Name" id={`${formId}-name`} error={errors.name} required>
                        <input
                          id={`${formId}-name`}
                          type="text"
                          autoComplete="name"
                          placeholder="Your full name"
                          value={data.name}
                          onChange={update('name')}
                          disabled={isSubmitting}
                          className="form-field min-h-[48px]"
                          aria-required="true"
                        />
                      </FormField>

                      <FormField label="Email Address" id={`${formId}-email`} error={errors.email} required>
                        <input
                          id={`${formId}-email`}
                          type="email"
                          autoComplete="email"
                          placeholder="yourname@gmail.com"
                          value={data.email}
                          onChange={update('email')}
                          disabled={isSubmitting}
                          className="form-field min-h-[48px]"
                          aria-required="true"
                        />
                      </FormField>
                    </div>

                    <FormField label="Project Type" id={`${formId}-type`} error={errors.projectType} required>
                      <select
                        id={`${formId}-type`}
                        value={data.projectType}
                        onChange={update('projectType')}
                        disabled={isSubmitting}
                        className="form-field min-h-[48px] bg-brand-deep text-brand-cream"
                        aria-required="true"
                      >
                        <option value="" disabled>
                          Select a service…
                        </option>
                        {PROJECT_TYPES.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </FormField>

                    <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
                      <FormField label="Estimated Budget" id={`${formId}-budget`}>
                        <select
                          id={`${formId}-budget`}
                          value={data.budget}
                          onChange={update('budget')}
                          disabled={isSubmitting}
                          className="form-field min-h-[48px] bg-brand-deep text-brand-cream"
                        >
                          <option value="" disabled>
                            Select a range…
                          </option>
                          {BUDGETS.map((b) => (
                            <option key={b} value={b}>
                              {b}
                            </option>
                          ))}
                        </select>
                      </FormField>

                      <FormField label="Target Date / Deadline" id={`${formId}-deadline`}>
                        <input
                          id={`${formId}-deadline`}
                          type="text"
                          placeholder="e.g. Next weekend or Flexible"
                          value={data.deadline}
                          onChange={update('deadline')}
                          disabled={isSubmitting}
                          className="form-field min-h-[48px]"
                        />
                      </FormField>
                    </div>

                    <FormField
                      label="Tell me about your project"
                      id={`${formId}-message`}
                      error={errors.message}
                      required
                    >
                      <textarea
                        id={`${formId}-message`}
                        rows={4}
                        placeholder="Describe your concept, shoot location, or design ideas…"
                        value={data.message}
                        onChange={update('message')}
                        disabled={isSubmitting}
                        className="form-field"
                        aria-required="true"
                      />
                    </FormField>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-solid-gold w-full py-4 text-xs sm:text-sm"
                    >
                      <MessageCircle size={17} className="fill-current" />
                      <span>Send Enquiry via WhatsApp</span>
                      <ArrowUpRight size={16} />
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>

          {/* Direct Contact & Official Socials */}
          <Reveal delay={0.12} className="space-y-6">
            <div className="depth-card rounded-3xl p-6 space-y-5">
              <p className="font-heading text-brand-gold text-[11px] font-semibold tracking-[0.2em] uppercase">
                Direct Contact
              </p>

              <a
                href={`mailto:${contactInfo.email}`}
                className="flex items-center gap-3.5 group"
                aria-label={`Email Matheesha Mihisara at ${contactInfo.email}`}
              >
                <div className="w-11 h-11 rounded-2xl bg-brand-deep/75 border border-brand-cream/15 flex items-center justify-center text-brand-mist group-hover:border-brand-gold group-hover:text-brand-gold transition-colors flex-shrink-0">
                  <Mail size={16} />
                </div>
                <div className="min-w-0">
                  <p className="font-heading text-[10px] tracking-[0.16em] uppercase text-brand-muted">
                    Email
                  </p>
                  <p className="font-body text-brand-cream text-xs sm:text-sm group-hover:text-brand-gold transition-colors truncate">
                    {contactInfo.email}
                  </p>
                </div>
              </a>

              <a
                href={contactInfo.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 group"
                aria-label="Contact Matheesha Mihisara on WhatsApp"
              >
                <div className="w-11 h-11 rounded-2xl bg-brand-deep/75 border border-brand-cream/15 flex items-center justify-center text-brand-mist group-hover:border-brand-gold group-hover:text-brand-gold transition-colors flex-shrink-0">
                  <MessageCircle size={16} />
                </div>
                <div>
                  <p className="font-heading text-[10px] tracking-[0.16em] uppercase text-brand-muted">
                    WhatsApp
                  </p>
                  <p className="font-body text-brand-cream text-xs sm:text-sm font-semibold group-hover:text-brand-gold transition-colors">
                    {contactInfo.whatsapp}
                  </p>
                </div>
              </a>

              <a
                href={`tel:${contactInfo.whatsapp.replace(/\s+/g, '')}`}
                className="flex items-center gap-3.5 group"
                aria-label="Call Matheesha Mihisara directly"
              >
                <div className="w-11 h-11 rounded-2xl bg-brand-deep/75 border border-brand-cream/15 flex items-center justify-center text-brand-mist group-hover:border-brand-gold group-hover:text-brand-gold transition-colors flex-shrink-0">
                  <Phone size={16} />
                </div>
                <div>
                  <p className="font-heading text-[10px] tracking-[0.16em] uppercase text-brand-muted">
                    Direct Call
                  </p>
                  <p className="font-body text-brand-cream text-xs sm:text-sm group-hover:text-brand-gold transition-colors">
                    {contactInfo.whatsapp}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-brand-deep/75 border border-brand-cream/15 flex items-center justify-center text-brand-gold flex-shrink-0">
                  <MapPin size={16} />
                </div>
                <div>
                  <p className="font-heading text-[10px] tracking-[0.16em] uppercase text-brand-muted">
                    Based In
                  </p>
                  <p className="font-body text-brand-cream text-xs sm:text-sm">
                    {contactInfo.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Official Social Channels */}
            <div className="depth-card rounded-3xl p-6">
              <p className="font-heading text-brand-gold text-[11px] font-semibold tracking-[0.2em] uppercase mb-4">
                Official Channels
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {[
                  {
                    label: 'TikTok',
                    handle: contactInfo.tiktokHandle,
                    href: contactInfo.tiktok,
                    icon: <TikTok size={16} />,
                  },
                  {
                    label: 'Instagram',
                    handle: contactInfo.instagramHandle,
                    href: contactInfo.instagram,
                    icon: <Instagram size={16} />,
                  },
                  {
                    label: 'YouTube',
                    handle: contactInfo.youtubeHandle,
                    href: contactInfo.youtube,
                    icon: <Youtube size={16} />,
                  },
                  {
                    label: 'Facebook',
                    handle: 'Official Page',
                    href: contactInfo.facebook,
                    icon: <Facebook size={16} />,
                  },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col gap-1.5 rounded-2xl bg-brand-deep/65 border border-brand-cream/12 p-3.5 hover:border-brand-gold hover:bg-brand-deep transition-all group"
                    aria-label={`Matheesha Mihisara on ${social.label}`}
                  >
                    <div className="flex items-center justify-between text-brand-gold">
                      {social.icon}
                      <ArrowUpRight
                        size={13}
                        className="opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                      />
                    </div>
                    <span className="font-heading text-xs font-bold text-brand-cream">
                      {social.label}
                    </span>
                    <span className="font-mono text-[9.5px] text-brand-muted truncate">
                      {social.handle}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={contactInfo.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-solid-gold py-3.5 text-xs"
              >
                <MessageCircle size={15} className="fill-current" />
                <span>WhatsApp</span>
              </a>
              <a
                href={`tel:${contactInfo.whatsapp.replace(/\s+/g, '')}`}
                className="btn-outline-cream py-3.5 text-xs"
              >
                <Phone size={14} />
                <span>Call Now</span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
