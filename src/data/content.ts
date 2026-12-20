// ─── Project / Portfolio Data ─────────────────────────────────────────────
export type ProjectCategory =
  | 'Photography'
  | 'Cinematography'
  | 'Cinematic Videos'
  | 'Graphic Design'
  | 'Digital Content';

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  year: number;
  description: string;
  fullDescription: string;
  image: string;
  objectPosition?: string;
  videoUrl?: string;
  youtubeId?: string;
  gallery?: string[];
  tags: string[];
  featured?: boolean;
}

export interface TikTokReel {
  id: string;
  videoId: string;
  label: string;
  title: string;
  subtitle: string;
  url: string;
  embedUrl: string;
}

export const tiktokReels: TikTokReel[] = [
  {
    id: 'tiktok-reel-01',
    videoId: '7720691633418702087',
    label: 'Reel 01 · TikTok',
    title: 'Featured Visual Story',
    subtitle: 'Latest short-form reel edited & directed by Matheesha Mihisara.',
    url: 'https://www.tiktok.com/@matheeshamihisara11/video/7720691633418702087',
    embedUrl:
      'https://www.tiktok.com/player/v1/7720691633418702087?embed_from=oembed&music_info=1&description=1&autoplay=0',
  },
  {
    id: 'tiktok-reel-02',
    videoId: '7719408434424188168',
    label: 'Reel 02 · TikTok',
    title: 'Cinematic Short Edit',
    subtitle: 'Vertical motion storytelling crafted for TikTok & social audiences.',
    url: 'https://www.tiktok.com/@matheeshamihisara11/video/7719408434424188168',
    embedUrl:
      'https://www.tiktok.com/player/v1/7719408434424188168?embed_from=oembed&music_info=1&description=1&autoplay=0',
  },
];

export const projects: Project[] = [
  {
    id: 'sakura-poster-01',
    title: 'Sakura — Quiet Heart, Strong Will',
    category: 'Graphic Design',
    year: 2026,
    description: 'Japanese editorial poster edit blending bold typography, katana framing, and portrait mood.',
    fullDescription:
      'A stylized poster design and portrait manipulation featuring bilingual Japanese–English typography ("静かな心、強い意志。"), crisp headline layering, and cinematic color grading.',
    image: `${import.meta.env.BASE_URL}sakura-poster-edit.jpg`,
    objectPosition: 'object-top',
    tags: ['Poster Design', 'Typography', 'Portrait Edit', 'Editorial'],
    featured: true,
  },
  {
    id: 'colombo-night-stroll-01',
    title: 'Colombo Night Stroll',
    category: 'Photography',
    year: 2026,
    description: 'Candid night street storytelling capturing a father and baby amid glowing city traffic.',
    fullDescription:
      'An intimate Sri Lankan street documentary series photographed after dark in Colombo. Warm street lamps and cool car highlights frame a quiet, human moment in the middle of urban motion.',
    image: `${import.meta.env.BASE_URL}colombo-night-father-baby.jpg`,
    objectPosition: 'object-top',
    gallery: [
      `${import.meta.env.BASE_URL}colombo-night-father-baby.jpg`,
      `${import.meta.env.BASE_URL}colombo-night-father-baby-close.jpg`,
    ],
    tags: ['Street Photography', 'Night Shoot', 'Colombo', 'Candid'],
    featured: true,
  },
  {
    id: 'colombo-light-trails-01',
    title: 'Colombo Light Trails',
    category: 'Cinematography',
    year: 2026,
    description: 'Long-exposure night frame painting red and amber traffic streaks across the city.',
    fullDescription:
      'A high-contrast urban night visual created with slow-shutter motion trails, contrasting glowing fairy lights above with streaking vehicle headlights and taillights below.',
    image: `${import.meta.env.BASE_URL}colombo-light-trails.jpg`,
    objectPosition: 'object-center',
    tags: ['Long Exposure', 'Night Visuals', 'Colombo', 'Color Grade'],
    featured: true,
  },
  {
    id: 'colombo-festive-tower-01',
    title: 'Festive Skyline — Colombo',
    category: 'Photography',
    year: 2026,
    description: 'Illuminated magenta festive tower beside golden diagonal skyscraper architecture.',
    fullDescription:
      'A vibrant night architecture study balancing bold magenta LED textures with warm golden geometry across Colombo’s night skyline.',
    image: `${import.meta.env.BASE_URL}colombo-festive-tower.jpg`,
    objectPosition: 'object-center',
    tags: ['Architecture', 'Night City', 'Colombo', 'Color Contrast'],
    featured: true,
  },
  {
    id: 'hope-2026-2027-01',
    title: 'HOPE — 2026 / 2027 Concept Edit',
    category: 'Graphic Design',
    year: 2026,
    description: 'Atmospheric portrait artwork combining hand-drawn typography and warm woodland tones.',
    fullDescription:
      'An editorial graphic concept edit using layered background typography masked behind the subject to create depth, mood, and a reflective seasonal narrative.',
    image: `${import.meta.env.BASE_URL}hope-2026-2027-edit.jpg`,
    objectPosition: 'object-top',
    tags: ['Graphic Edit', 'Typography', 'Depth Masking', 'Creative Direction'],
    featured: true,
  },
  {
    id: 'velvet-premaya-01',
    title: 'Velvet Premaya — Book Portrait Series',
    category: 'Photography',
    year: 2026,
    description: 'Outdoor literary portrait series featuring soft forest bokeh and poetic framing.',
    fullDescription:
      'A natural-light portrait study centered around the Sinhala book "Velvet Premaya". Captured in deep woodland shadows with creamy bokeh and intimate storytelling.',
    image: `${import.meta.env.BASE_URL}velvet-premaya-book-cover.jpg`,
    objectPosition: 'object-top',
    gallery: [
      `${import.meta.env.BASE_URL}velvet-premaya-book-cover.jpg`,
      `${import.meta.env.BASE_URL}velvet-premaya-reading.jpg`,
    ],
    tags: ['Portrait Series', 'Literary Shoot', 'Natural Light', 'Bokeh'],
    featured: true,
  },
  {
    id: 'golden-woods-portrait-01',
    title: 'Golden Woods Editorial',
    category: 'Photography',
    year: 2026,
    description: 'Warm woodland portrait frames with natural depth, candid gaze, and earth-toned grading.',
    fullDescription:
      'An outdoor portrait session photographed along tree-lined trails using organic golden bokeh, textured bark framing, and natural cinematic skin tones.',
    image: `${import.meta.env.BASE_URL}forest-portrait-glance.jpg`,
    objectPosition: 'object-top',
    gallery: [
      `${import.meta.env.BASE_URL}forest-portrait-glance.jpg`,
      `${import.meta.env.BASE_URL}forest-editorial-portrait.jpg`,
    ],
    tags: ['Outdoor Portrait', 'Editorial', 'Warm Tones', 'Natural Bokeh'],
  },
  {
    id: 'cinematic-video-01',
    title: 'Cinematic Video — Temple & Nature',
    category: 'Cinematic Videos',
    year: 2025,
    description: 'Atmospheric Sri Lankan temple and nature visual with drone aerials and rich color grade.',
    fullDescription:
      'A cinematic visual journey capturing the calm of temple architecture and lush Sri Lankan landscapes. Produced with aerial framing, moody grading, and ambient storytelling.',
    image: `${import.meta.env.BASE_URL}cinematic-video-thumb.jpg`,
    videoUrl: 'https://www.youtube.com/embed/IIWjGxu0ETw',
    youtubeId: 'IIWjGxu0ETw',
    tags: ['Cinematic Video', 'Drone Visuals', 'Temple & Nature', '4K Production'],
  },
  {
    id: 'lakeside-flute-melody-01',
    title: 'Lakeside Flute Melody Portrait',
    category: 'Photography',
    year: 2025,
    description: 'Traditional flute melody portrait on the stone pier with purple lotus blooms.',
    fullDescription:
      'A cultural fine-art portrait session set beside serene lake waters, featuring a wooden flute, purple lotus blooms, and soft outdoor daylight.',
    image: `${import.meta.env.BASE_URL}lakeside-flute-portrait.jpg`,
    objectPosition: 'object-top',
    gallery: [
      `${import.meta.env.BASE_URL}lakeside-flute-portrait.jpg`,
      `${import.meta.env.BASE_URL}lakeside-flute-portrait-v2.jpg`,
    ],
    tags: ['Cultural Portrait', 'Flute Melody', 'Lakeside', 'Fine Art'],
  },
  {
    id: 'lakeside-cinematic-01',
    title: 'Lakeside Serenity Visual',
    category: 'Cinematography',
    year: 2025,
    description: 'Atmospheric widescreen landscape frame with reflective water and birds in motion.',
    fullDescription:
      'A contemplative cinematic frame capturing still reflection by a wooden pier, balanced with motion and solitary atmosphere.',
    image: `${import.meta.env.BASE_URL}lakeside-cinematic-session.jpg`,
    objectPosition: 'object-center',
    tags: ['Cinematography', 'Landscape Frame', 'Reflections', 'Visual Story'],
  },
  {
    id: 'lotus-portrait-01',
    title: 'Purple Lotus Traditional Portrait',
    category: 'Photography',
    year: 2025,
    description: 'Serene outdoor portrait blending Sri Lankan heritage and purple lotus blooms.',
    fullDescription:
      'A cultural portrait study pairing Nil Manel blooms against weathered brick textures and flattering natural daylight.',
    image: `${import.meta.env.BASE_URL}lotus-portrait-photography.jpg`,
    objectPosition: 'object-top',
    tags: ['Heritage Portrait', 'Natural Light', 'Sri Lankan Culture'],
  },
  {
    id: 'photography-forest-01',
    title: 'Bloom & Solitude Editorial',
    category: 'Photography',
    year: 2025,
    description: 'Fine-art outdoor portrait blending serene wetland textures with floral elegance.',
    fullDescription:
      'A fine-art editorial portrait study uniting satin red accents, white florals, and atmospheric natural light.',
    image: `${import.meta.env.BASE_URL}red-serenity-portrait.jpg`,
    objectPosition: 'object-top',
    tags: ['Editorial Portrait', 'Fine Art', 'Natural Light'],
  },
  {
    id: 'birthday-shoot-01',
    title: 'Birthday Shoot & Crimson Bloom',
    category: 'Photography',
    year: 2025,
    description: 'Cinematic celebration portrait session styled with classic red roses and moody tones.',
    fullDescription:
      'An intimate portrait series capturing celebration and elegance with deep crimson roses, dark attire, and soft ambient lighting.',
    image: `${import.meta.env.BASE_URL}birthday-shoot-celebration.jpg`,
    objectPosition: 'object-top',
    gallery: [
      `${import.meta.env.BASE_URL}birthday-shoot-celebration.jpg`,
      `${import.meta.env.BASE_URL}rose-bouquet-portrait.jpg`,
    ],
    tags: ['Birthday Shoot', 'Portrait', 'Celebration', 'Moody Grade'],
  },
  {
    id: 'digital-content-celebration-01',
    title: 'Joy & Air Social Campaign',
    category: 'Digital Content',
    year: 2025,
    description: 'Vibrant celebratory lifestyle visual crafted for engaging social reels.',
    fullDescription:
      'Bright, energetic visual storytelling created for personal celebrations and high-retention social media feeds.',
    image: `${import.meta.env.BASE_URL}celebration-lifestyle-content.jpg`,
    objectPosition: 'object-top',
    tags: ['Digital Content', 'Social Reels', 'Lifestyle'],
  },
  {
    id: 'cinematography-shoot-01',
    title: 'Urban Portrait Cinematic Session',
    category: 'Cinematography',
    year: 2025,
    description: 'Outdoor cinematic capture with natural depth of field and authentic urban mood.',
    fullDescription:
      'A natural-light cinematic portrait study highlighting candid emotion, subtle movement, and rich film-inspired tones.',
    image: `${import.meta.env.BASE_URL}cinematography-shoot.jpg`,
    objectPosition: 'object-top',
    tags: ['Cinematography', 'Outdoor Session', 'Color Grade'],
  },
];

// ─── Services ─────────────────────────────────────────────────────────────
export interface Service {
  id: string;
  iconKey: 'camera' | 'film' | 'sliders' | 'palette' | 'clapperboard' | 'sparkles';
  title: string;
  description: string;
  deliverables: string[];
}

export const services: Service[] = [
  {
    id: 'photography',
    iconKey: 'camera',
    title: 'Photography',
    description:
      'Editorial portraits, night street stories, birthdays, cultural shoots, and lifestyle photography graded with signature mood.',
    deliverables: ['Portrait Sessions', 'Night & Street', 'Celebrations & Events', 'Cultural & Editorial'],
  },
  {
    id: 'cinematography',
    iconKey: 'film',
    title: 'Cinematography & Video',
    description:
      'Cinematic brand videos, atmospheric short films, aerial visuals, and visual storytelling built to hold attention.',
    deliverables: ['Brand Films', 'Short-Form Visuals', 'Event Coverage', 'Atmospheric Frames'],
  },
  {
    id: 'editing',
    iconKey: 'sliders',
    title: 'Video Editing & Color Grade',
    description:
      'Clean pacing, expressive color grading, sound design, and transitions that transform raw clips into cinematic stories.',
    deliverables: ['Cinematic Grading', 'Reel Editing', 'Sound Design', 'Visual Polish'],
  },
  {
    id: 'design',
    iconKey: 'palette',
    title: 'Graphic & Poster Design',
    description:
      'Stylized portrait posters, depth-masked typography edits, covers, and clean digital identities that stand out.',
    deliverables: ['Poster Art', 'Typography Edits', 'Social Graphics', 'Creative Covers'],
  },
  {
    id: 'social',
    iconKey: 'clapperboard',
    title: 'TikTok, Reels & Social Content',
    description:
      'Vertical short-form storytelling tailored for TikTok, Instagram Reels, and YouTube Shorts with cohesive visual direction.',
    deliverables: ['TikTok Edits', 'Instagram Reels', 'YouTube Shorts', 'Content Packages'],
  },
  {
    id: 'ai',
    iconKey: 'sparkles',
    title: 'AI & Concept Visuals',
    description:
      'Experimental visual concepts, moodboards, and modern AI-assisted workflows that bring ambitious ideas to life.',
    deliverables: ['Concept Art', 'Creative Direction', 'Experimental Edits', 'Visual Moodboards'],
  },
];

// ─── Process Steps ────────────────────────────────────────────────────────
export const processSteps = [
  {
    number: '01',
    title: 'Discover',
    description:
      'We talk through your vision, mood, location, and the exact feeling you want every frame or video to leave behind.',
  },
  {
    number: '02',
    title: 'Concept',
    description:
      'References, lighting direction, styling notes, and editing rhythm are mapped out before we hit record or shutter.',
  },
  {
    number: '03',
    title: 'Create',
    description:
      'Every shoot and edit is handled hands-on — balancing authentic human emotion with deliberate framing and depth.',
  },
  {
    number: '04',
    title: 'Deliver',
    description:
      'Color-graded, high-resolution photos, vertical reels, and poster artwork delivered ready for print and social platforms.',
  },
];

// ─── Navigation Links ─────────────────────────────────────────────────────
export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Reels', href: '#reels' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

// ─── Contact & Social Info ────────────────────────────────────────────────
export const contactInfo = {
  brandName: 'Matheesha Mihisara',
  email: 'matheeshamihisara3m@gmail.com',
  whatsapp: '+94 77 049 8850',
  whatsappLink: 'https://wa.me/94770498850',
  tiktok: 'https://www.tiktok.com/@matheeshamihisara11?is_from_webapp=1&sender_device=pc',
  tiktokHandle: '@matheeshamihisara11',
  instagram: 'https://www.instagram.com/matheeshamihisara11/',
  instagramHandle: '@matheeshamihisara11',
  youtube: 'https://www.youtube.com/@MatheeshaMihisara2',
  youtubeHandle: '@MatheeshaMihisara2',
  facebook: 'https://www.facebook.com/profile.php?id=61597731752710',
  location: 'Sri Lanka',
};

// ─── Creator Info ─────────────────────────────────────────────────────────
export const creatorInfo = {
  name: 'Matheesha Mihisara',
  role: 'Photographer · Filmmaker · Visual Designer',
  tagline: 'Turning everyday light, city nights, and raw ideas into cinematic visual stories.',
  motto: 'Think creatively. Create differently. Make it memorable.',
  skills: [
    'Photography',
    'Cinematography',
    'Video Editing',
    'Poster & Graphic Design',
    'TikTok & Reels',
    'AI & Concept Visuals',
  ],
};
