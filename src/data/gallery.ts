import arunadeshPortrait from '../assets/images/arunadesh-portrait.jpg';

export interface PhotoFrame {
  id: string;
  frameNumber: string;
  image: string;
  alt: string;
  title: string;
  category: string;
  role: 'featured-large' | 'secondary' | 'vertical' | 'dramatic';
  isDemo: boolean;
}

export interface PhotographyService {
  number: string;
  title: string;
  description: string;
}

export interface ExpertiseItem {
  code: string;
  name: string;
  focus: 'Technical' | 'Discipline' | 'Craft';
  detail: string;
  visual?: string;
  visualAlt?: string;
  visualPosition?: string;
  overlayMode?: 'viewfinder' | 'thirds' | 'geometry' | 'lighting';
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const PHOTOGRAPHER_PORTRAIT = arunadeshPortrait;

export const SITE_CONFIG = {
  brand: 'ARUNGRAPHY.',
  photographer: 'Arunadesh V.C.',
  tagline: 'Every Frame Holds a Feeling.',
  instagramHandle: '@arungraphy_',
  instagramUrl: 'https://www.instagram.com/arungraphy_/',
  email: 'arungraphy14@gmail.com',
  whatsappCountryCode: '91',
  whatsappNumber: '9591106377',
  phoneDisplay: '9591106377',
  locationPrimary: 'Bangalore, Karnataka, India',
  locationSecondary: 'Bidar, Karnataka',
  locationBadge: 'BANGALORE · BIDAR · INDIA',
  travelNote: 'Open to travel for photography assignments.',
  languages: ['English', 'Kannada', 'Hindi'],
};

/**
 * CENTRAL GALLERY DATA
 * All portfolio images live in `public/images/portfolio/`.
 * To replace any temporary demo image with Arunadesh's final photographs,
 * update the `image` path (and set `isDemo: false`) below.
 */
export const STUDIO_SESSIONS: PhotoFrame[] = [
  {
    id: 'frame-001',
    frameNumber: 'FRAME 001',
    image: '/images/portfolio/02_brown_studio_portrait.jpg',
    alt: 'Studio portrait in deep brown attire against warm textured backdrop',
    title: 'The Portrait',
    category: 'Studio Photography',
    role: 'featured-large',
    isDemo: true,
  },
  {
    id: 'frame-002',
    frameNumber: 'FRAME 002',
    image: '/images/portfolio/03_white_pink_fashion.jpg',
    alt: 'Fashion studio portrait in white and pink styling against charcoal grey',
    title: 'Soft Expressions',
    category: 'Studio Photography',
    role: 'secondary',
    isDemo: true,
  },
  {
    id: 'frame-003',
    frameNumber: 'FRAME 003',
    image: '/images/portfolio/04_red_editorial_portrait.jpg',
    alt: 'Editorial studio portrait in red dress against rich umber backdrop',
    title: 'In Colour',
    category: 'Studio Photography',
    role: 'vertical',
    isDemo: false,
  },
  {
    id: 'frame-004',
    frameNumber: 'FRAME 004',
    image: '/images/portfolio/05_black_studio_portrait.jpg',
    alt: 'Dramatic low-key studio portrait in black sheer styling',
    title: 'The Studio Mood',
    category: 'Studio Photography',
    role: 'dramatic',
    isDemo: false,
  },
];

export const SERVICES: PhotographyService[] = [
  {
    number: '01',
    title: 'Fashion Photography',
    description:
      'Where style meets creativity. Capturing fashion, personality and visual expression through carefully composed frames.',
  },
  {
    number: '02',
    title: 'Portrait Photography',
    description:
      'Every face tells a story. Creating expressive portraits that highlight individuality and personality.',
  },
  {
    number: '03',
    title: 'Commercial Photography',
    description:
      'Creating impactful visual content that helps brands and businesses communicate through photography.',
  },
  {
    number: '04',
    title: 'Event Photography',
    description:
      'Preserving the emotions, celebrations and unforgettable moments that make every occasion special.',
  },
  {
    number: '05',
    title: 'E-commerce Photography',
    description:
      'Presenting products through clean, detailed and visually engaging photography.',
  },
  {
    number: '06',
    title: 'Architectural Photography',
    description:
      'Exploring the beauty of spaces, structures, lines and perspectives.',
  },
];

export const JOURNEY_DATA = {
  certification: {
    label: 'PHOTOGRAPHY CERTIFICATION',
    title: "Master's Photography Course",
    institution: 'Indian Photo Academy',
    summary:
      'Structured studio and visual storytelling training across camera craft, lighting setups, editorial framing, and post-processing.',
  },
  experience: {
    label: 'PROFESSIONAL EXPERIENCE',
    title: 'Assistant Photographer',
    institution: 'Indian Photo Academy',
    duration: 'Duration: 3 Months',
    highlights: [
      'Assisted in professional portrait and fashion photoshoots.',
      'Managed studio equipment.',
      'Worked with lighting equipment, reflectors and backdrops.',
      'Supported photographers during assignments.',
    ],
  },
  academic: {
    label: 'ACADEMIC BACKGROUND',
    degree: 'B.Tech',
    institution: 'University of Visvesvaraya College of Engineering',
  },
};

export const EXPERTISE_SKILLS: ExpertiseItem[] = [
  {
    code: '01',
    name: 'Camera Operation',
    focus: 'Technical',
    detail:
      'Precise exposure, focus control, and dependable handling across studio and on-location setups.',
    visual: arunadeshPortrait,
    visualAlt: 'Arunadesh V.C. operating his Canon camera',
    visualPosition: 'object-center',
    overlayMode: 'viewfinder',
  },
  {
    code: '02',
    name: 'Portrait Photography',
    focus: 'Discipline',
    detail:
      'Drawing out natural expression, posture, and quiet presence in front of the lens.',
    visual: '/images/portfolio/05_black_studio_portrait.jpg',
    visualAlt: 'Expressive low-key studio portrait',
    visualPosition: 'object-[50%_18%]',
    overlayMode: 'viewfinder',
  },
  {
    code: '03',
    name: 'Fashion Photography',
    focus: 'Discipline',
    detail:
      'Balancing silhouette, wardrobe detail, and editorial attitude in motion or stillness.',
    visual: '/images/portfolio/04_red_editorial_portrait.jpg',
    visualAlt: 'Editorial fashion portrait in red styling',
    visualPosition: 'object-[50%_15%]',
    overlayMode: 'viewfinder',
  },
  {
    code: '04',
    name: 'E-commerce Photography',
    focus: 'Discipline',
    detail:
      'Clean, sharp, detail-forward product presentation tailored for digital storefronts.',
    overlayMode: 'geometry',
  },
  {
    code: '05',
    name: 'Architectural Photography',
    focus: 'Discipline',
    detail:
      'Capturing structural geometry, natural light falloff, and spatial depth.',
    overlayMode: 'geometry',
  },
  {
    code: '06',
    name: 'Event Photography',
    focus: 'Discipline',
    detail:
      'Anticipating candid emotion, atmosphere, and key moments as celebrations unfold.',
    visual: arunadeshPortrait,
    visualAlt: 'Capturing live moments through the camera viewfinder',
    visualPosition: 'object-center',
    overlayMode: 'viewfinder',
  },
  {
    code: '07',
    name: 'Lighting Techniques',
    focus: 'Craft',
    detail:
      'Shaping strobes, natural daylight, reflectors, and backdrops to set the mood of each frame.',
    visual: '/images/portfolio/02_brown_studio_portrait.jpg',
    visualAlt: 'Warm directional studio lighting and backdrop tonal gradient',
    visualPosition: 'object-[50%_14%]',
    overlayMode: 'lighting',
  },
  {
    code: '08',
    name: 'Composition',
    focus: 'Craft',
    detail:
      'Arranging visual weight, leading lines, and negative space with intention.',
    visual: '/images/portfolio/03_white_pink_fashion.jpg',
    visualAlt: 'Balanced studio portrait framing',
    visualPosition: 'object-[50%_15%]',
    overlayMode: 'thirds',
  },
  {
    code: '09',
    name: 'Framing',
    focus: 'Craft',
    detail:
      'Choosing focal perspective and crop tension so every edge supports the story.',
    visual: '/images/portfolio/05_black_studio_portrait.jpg',
    visualAlt: 'Tight editorial framing around expression',
    visualPosition: 'object-[50%_18%]',
    overlayMode: 'thirds',
  },
  {
    code: '10',
    name: 'Post-processing',
    focus: 'Craft',
    detail:
      'Refining tone, skin fidelity, contrast, and colour harmony without losing authenticity.',
    visual: '/images/portfolio/04_red_editorial_portrait.jpg',
    visualAlt: 'Rich colour grading and natural skin tones in studio portraiture',
    visualPosition: 'object-[50%_15%]',
    overlayMode: 'lighting',
  },
];

export const CREATIVE_PROCESS: ProcessStep[] = [
  {
    step: '01',
    title: 'UNDERSTAND',
    description: 'Understanding the subject, concept and creative vision.',
  },
  {
    step: '02',
    title: 'LIGHT',
    description: 'Exploring lighting, shadows and atmosphere.',
  },
  {
    step: '03',
    title: 'COMPOSE',
    description: 'Finding the right framing, balance and perspective.',
  },
  {
    step: '04',
    title: 'CAPTURE',
    description: 'Preserving expressions, details and moments.',
  },
  {
    step: '05',
    title: 'REFINE',
    description: 'Enhancing the final photograph through post-processing.',
  },
];

export const AVAILABILITY_LIST = [
  'Freelance Photography Assignments',
  'Fashion Photoshoots',
  'Portrait Sessions',
  'Event Photography',
  'Commercial Photography',
  'Product Photography',
];

export const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  'Freelance Photography Assignment',
  'Creative Photoshoot',
];
