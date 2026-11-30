export interface PhotoFrame {
  id: string;
  frameNumber: string;
  image: string;
  alt: string;
  title: string;
  category: string;
  orientation: 'portrait' | 'landscape';
  isDemo: boolean;
}

export interface PhotographyService {
  number: string;
  title: string;
  description: string;
}

export interface CraftPillar {
  code: string;
  name: string;
  subtitle: string;
  detail: string;
  visual: string;
  visualAlt: string;
  visualPosition: string;
  guidesDefault: boolean;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const PHOTOGRAPHER_PORTRAIT = '/images/portfolio/IMG_1147.JPEG';
export const BRAND_LOGO = '/images/portfolio/IMG_1130.PNG';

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
 * All photographs in `public/images/portfolio/` are original full-resolution works.
 */
export const STUDIO_SESSIONS: PhotoFrame[] = [
  {
    id: 'frame-001',
    frameNumber: 'FRAME 001',
    image: '/images/portfolio/IMG_2207.JPG',
    alt: 'Seated studio portrait in brown attire against warm textured backdrop',
    title: 'The Portrait',
    category: 'Studio Photography',
    orientation: 'portrait',
    isDemo: false,
  },
  {
    id: 'frame-002',
    frameNumber: 'FRAME 002',
    image: '/images/portfolio/IMG_2210.JPG',
    alt: 'Fashion studio portrait in white and pink styling against charcoal grey',
    title: 'Soft Expressions',
    category: 'Fashion & Studio',
    orientation: 'portrait',
    isDemo: false,
  },
  {
    id: 'frame-003',
    frameNumber: 'FRAME 003',
    image: '/images/portfolio/IMG_2198.JPG',
    alt: 'Editorial studio portrait in red dress illuminated against warm umber tone',
    title: 'In Colour',
    category: 'Studio Photography',
    orientation: 'portrait',
    isDemo: false,
  },
  {
    id: 'frame-004',
    frameNumber: 'FRAME 004',
    image: '/images/portfolio/IMG_2199.JPG',
    alt: 'Side-profile studio portrait in red dress looking over shoulder',
    title: 'The Silhouette',
    category: 'Editorial Portrait',
    orientation: 'portrait',
    isDemo: false,
  },
  {
    id: 'frame-005',
    frameNumber: 'FRAME 005',
    image: '/images/portfolio/IMG_2202.JPG',
    alt: 'Intimate close-up portrait in red styling capturing gentle gaze',
    title: 'Closer Still',
    category: 'Studio Photography',
    orientation: 'portrait',
    isDemo: false,
  },
  {
    id: 'frame-006',
    frameNumber: 'FRAME 006',
    image: '/images/portfolio/IMG_2205.JPG',
    alt: 'Dramatic low-key studio portrait in black sheer styling',
    title: 'The Studio Mood',
    category: 'Studio Photography',
    orientation: 'portrait',
    isDemo: false,
  },
  {
    id: 'frame-007',
    frameNumber: 'FRAME 007',
    image: '/images/portfolio/IMG_1545.JPG',
    alt: 'Outdoor portrait seated on coastal rocks overlooking sea and misty hills',
    title: 'By the Coast',
    category: 'Outdoor Portrait',
    orientation: 'landscape',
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

export const CRAFT_PILLARS: CraftPillar[] = [
  {
    code: '01',
    name: 'Camera Operation',
    subtitle: 'Optical Control & Precision',
    detail:
      'Confident manual exposure, focus accuracy, and lens choice tailored to both controlled studio sets and dynamic outdoor light.',
    visual: '/images/portfolio/IMG_1147.JPEG',
    visualAlt: 'Arunadesh V.C. operating his Canon camera',
    visualPosition: 'object-center',
    guidesDefault: false,
  },
  {
    code: '02',
    name: 'Lighting Techniques',
    subtitle: 'Sculpting Light & Shadow',
    detail:
      'Using key strobes, reflectors, natural daylight, and textured backdrops to shape skin tone, depth, and mood inside every frame.',
    visual: '/images/portfolio/IMG_2207.JPG',
    visualAlt: 'Warm directional studio lighting on seated portrait',
    visualPosition: 'object-[50%_14%]',
    guidesDefault: false,
  },
  {
    code: '03',
    name: 'Composition',
    subtitle: 'Balance & Visual Weight',
    detail:
      'Arranging subject posture, negative space, and leading lines so the viewer’s eye lands naturally on emotion first.',
    visual: '/images/portfolio/IMG_1545.JPG',
    visualAlt: 'Balanced coastal landscape and subject composition',
    visualPosition: 'object-center',
    guidesDefault: true,
  },
  {
    code: '04',
    name: 'Framing',
    subtitle: 'Perspective & Edge Tension',
    detail:
      'Choosing angles, silhouettes, and crop proportions that isolate gesture and strengthen presence within the border.',
    visual: '/images/portfolio/IMG_2199.JPG',
    visualAlt: 'Side-profile editorial framing',
    visualPosition: 'object-[50%_14%]',
    guidesDefault: true,
  },
  {
    code: '05',
    name: 'Post-processing',
    subtitle: 'Tonal Fidelity & Grade',
    detail:
      'Thoughtful darkroom refinement of contrast, highlight roll-off, and rich natural colour while keeping skin authentic.',
    visual: '/images/portfolio/IMG_2202.JPG',
    visualAlt: 'Close-up studio colour grading and natural tonal fidelity',
    visualPosition: 'object-[50%_18%]',
    guidesDefault: false,
  },
];

export const APPLIED_DISCIPLINES = [
  'Portrait Photography',
  'Fashion Photography',
  'E-commerce Photography',
  'Architectural Photography',
  'Event Photography',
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
