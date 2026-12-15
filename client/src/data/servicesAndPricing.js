/**
 * Single Source of Truth for AJ Designers:
 * - 6 Primary Service Cards (with 6A & 6B inside Card 06)
 * - Individual Service Pricing
 * - Custom Pricing Calculator Categories & Tiers
 * - Monthly Growth Packages
 * - Pricing FAQs
 *
 * All prices are in USD with explicit billing labels (/video, /project, /month).
 */

export const SERVICES_SECTION_HEADER = {
  heading: 'Creative Solutions. Built Around Your Brand.',
  description:
    'Six specialized services designed to elevate your brand, strengthen your digital presence, and bring your creative vision to life.',
};

export const PRIMARY_SERVICES = [
  {
    id: '06',
    slug: 'ai-product-photography-brand-identity',
    number: '01',
    badge: 'Signature Service',
    categoryLabel: 'SERVICE 01 • AI PRODUCT PHOTOGRAPHY & BRAND IDENTITY',
    title: 'AI Product Photography & Brand Identity',
    headline: 'Transform Your Product. Elevate Your Brand.',
    shortDescription:
      'Premium AI-powered product visuals and distinctive brand identities designed to make your business instantly recognizable.',
    startingPrice: 'Product Photography — From $299 · Logo & Brand Identity — From $399',
    billingNote: 'One-time projects',
    ctaLabel: 'Explore Photography & Branding',
    image:
      '/showcase/portfolio/01-product-branding.jpg',
    subServices: {
      productPhotography: {
        code: '1A',
        title: 'AI Product Photography',
        tagline: 'One Product Photo. Endless Creative Possibilities.',
        included: [
          'Realistic AI Product Photoshoots',
          'Premium Studio & Lifestyle Visuals',
          'E-commerce & Advertising Imagery',
          'Branded Product Campaigns',
        ],
        startingPrice: 'From $299 / 5 Images',
        billingNote: 'One-time project',
      },
      brandIdentity: {
        code: '1B',
        title: 'Logo Design & Brand Identity',
        tagline: 'Built to Be Recognized. Designed to Be Remembered.',
        included: [
          'Professional Logo Design',
          'Logo Redesign',
          'Brand Colors & Typography',
          'Visual Identity Systems',
          'Brand Guidelines (selected packages)',
        ],
        startingPrice: 'Logo Design from $399 · Brand Identity from $1,299',
        billingNote: 'One-time projects',
      },
    },
    visualNote:
      'One product photo powers AI product visuals, while complete brand identity requires dedicated brand discovery, logo systems, color, and typography.',
  },
  {
    id: '01',
    slug: 'ai-ugc-video-ads',
    number: '02',
    categoryLabel: 'SERVICE 02 • AI UGC-STYLE VIDEO ADS',
    title: 'AI UGC-Style Video Ads',
    headline: 'Ads That Feel Native. Creative That Gets Noticed.',
    shortDescription:
      'AI-powered video ads with compelling hooks, realistic AI presenters, and engaging storytelling built for modern social platforms.',
    included: [
      'AI Presenters & Video Production',
      'Hooks, Scripts & Creative Concepts',
      'Product-Focused Video Ads',
      'Platform-Ready Editing & Captions',
    ],
    startingPrice: '$499 / 3 Videos',
    billingNote: 'One-time project',
    ctaLabel: 'Explore AI Video Ads',
    image:
      '/showcase/portfolio/03-ai-ugc-ads.jpg',
  },
  {
    id: '02',
    slug: 'ai-content-creation',
    number: '03',
    categoryLabel: 'SERVICE 03 • AI-POWERED CONTENT CREATION',
    title: 'AI-Powered Content Creation',
    headline: 'Fresh Ideas. Powerful Visuals.',
    shortDescription:
      "Premium branded visuals, social media creatives, and campaign graphics designed to strengthen your brand's digital presence.",
    included: [
      'AI-Assisted Branded Visuals',
      'Social Media Creatives',
      'Promotional & Campaign Graphics',
      'Professional Design Refinement',
    ],
    startingPrice: '$399/month',
    billingNote: 'Monthly',
    ctaLabel: 'Explore AI Content',
    image:
      '/showcase/portfolio/02-ai-content.jpg',
  },
  {
    id: '03',
    slug: 'social-media-management',
    number: '04',
    categoryLabel: 'SERVICE 04 • SOCIAL MEDIA MANAGEMENT',
    title: 'Social Media Management',
    headline: 'Your Brand. Consistently at Its Best.',
    shortDescription:
      'From content planning and creative production to publishing and reporting, we manage your social presence while you focus on your business.',
    included: [
      'Content Planning & Calendars',
      'Social Media Graphics & Captions',
      'Scheduling & Publishing',
      'Monthly Performance Reports',
    ],
    startingPrice: '$799/month',
    billingNote: 'Monthly',
    ctaLabel: 'Explore Social Management',
    image:
      '/showcase/portfolio/04-social-management.jpg',
  },
  {
    id: '04',
    slug: 'short-form-video-editing',
    number: '05',
    categoryLabel: 'SERVICE 05 • SHORT-FORM VIDEO EDITING',
    title: 'Short-Form Video Editing',
    headline: 'Your Footage. Our Creative Edge.',
    shortDescription:
      'Transform your footage into engaging Reels, TikToks, and YouTube Shorts with professional editing, captions, and motion graphics.',
    included: [
      'Reels, TikToks & YouTube Shorts',
      'Dynamic Editing & Transitions',
      'Animated Captions',
      'Motion Graphics & Sound Design',
    ],
    startingPrice: '$75/video',
    billingNote: 'Per video or monthly pack',
    ctaLabel: 'Explore Video Editing',
    image:
      '/showcase/portfolio/05-short-form-editing.jpg',
  },
  {
    id: '05',
    slug: 'social-media-marketing-strategy',
    number: '06',
    categoryLabel: 'SERVICE 06 • SOCIAL MEDIA MARKETING & STRATEGY',
    title: 'Social Media Marketing & Strategy',
    headline: 'Creative Thinking. Smarter Marketing.',
    shortDescription:
      'Audience-focused research, content strategies, and creative campaign planning designed to give your brand a clearer direction.',
    included: [
      'Audience & Competitor Research',
      'Content Strategy & Planning',
      'Creative Campaign Concepts',
      'Creative Testing Recommendations',
    ],
    startingPrice: '$499/project',
    billingNote: 'One-time project or monthly advisory',
    ctaLabel: 'Explore Marketing Strategy',
    image:
      '/showcase/portfolio/06-marketing-strategy.jpg',
  },
];

export const INDIVIDUAL_PRICING = [
  {
    id: 'ai-ugc-video-ads',
    number: '01',
    title: 'AI UGC-Style Video Ads',
    billingLabel: 'One-time project',
    packages: [
      { name: 'Launch', price: 499, priceLabel: '$499', deliverables: '3 AI video ads', highlighted: true },
      { name: 'Growth', price: 899, priceLabel: '$899', deliverables: '6 AI video ads' },
      { name: 'Scale', price: 1699, priceLabel: '$1,699', deliverables: '12 AI video ads' },
    ],
    includes:
      'Creative scripting, AI presenter/visual production, captions, 9:16 exports, and two revision rounds per approved creative batch.',
    scope:
      'Each finished video up to 30 seconds. Additional lengths, multiple languages, advanced scenes, and additional aspect ratios quoted separately.',
    ctaLabel: 'Start Your AI Ad Project',
  },
  {
    id: 'ai-content-creation',
    number: '02',
    title: 'AI Content Creation',
    billingLabel: 'Monthly',
    packages: [
      { name: 'Essential', price: 399, priceLabel: '$399/mo', deliverables: '8 branded visuals', highlighted: true },
      { name: 'Growth', price: 599, priceLabel: '$599/mo', deliverables: '14 branded visuals' },
      { name: 'Premium', price: 899, priceLabel: '$899/mo', deliverables: '22 branded visuals' },
    ],
    includes:
      'Creative direction, AI-assisted imagery, professional editing, brand adaptation, and final social-ready exports.',
    scope:
      'Unique static visuals only. Posting, account management, video production, and advanced product photoshoots are not included.',
    ctaLabel: 'Create My Content Plan',
  },
  {
    id: 'social-media-management',
    number: '03',
    title: 'Social Media Management',
    billingLabel: 'Monthly',
    packages: [
      { name: 'Essential', price: 799, priceLabel: '$799/mo', deliverables: '8 static posts + 2 video edits', highlighted: true },
      { name: 'Growth', price: 1499, priceLabel: '$1,499/mo', deliverables: '12 static posts + 4 video edits' },
      { name: 'Scale', price: 2499, priceLabel: '$2,499/mo', deliverables: '16 static posts + 8 video edits' },
    ],
    includes:
      'Content planning, agreed creative production, captions, scheduling, platform management, and monthly reports.',
    scope:
      'Platform limits and additional services are detailed in the Monthly Growth Packages section below.',
    ctaLabel: 'Explore Management Packages',
    scrollToId: 'monthly-growth-packages',
  },
  {
    id: 'short-form-video-editing',
    number: '04',
    title: 'Short-Form Video Editing',
    billingLabel: 'Per video / Monthly',
    packages: [
      { name: 'Single Video', price: 75, priceLabel: '$75', deliverables: '1 edited short' },
      { name: 'Creator Pack', price: 499, priceLabel: '$499/month', deliverables: '8 edited shorts', highlighted: true },
      { name: 'Growth Pack', price: 899, priceLabel: '$899/month', deliverables: '16 edited shorts' },
    ],
    includes:
      'Editing of client-supplied footage, captions, transitions, basic motion graphics, sound balancing, and two revision rounds per video.',
    scope:
      'Finished videos up to 60 seconds. Filming, advanced VFX, unusually lengthy raw footage, and complex animation are quoted separately.',
    ctaLabel: 'Get Your Videos Edited',
  },
  {
    id: 'social-media-marketing-strategy',
    number: '05',
    title: 'Social Media Marketing & Strategy',
    billingLabel: 'Project / Monthly',
    packages: [
      { name: '30-Day Growth Blueprint', price: 499, priceLabel: '$499/project', deliverables: 'Audit + 30-day content strategy', highlighted: true },
      { name: '90-Day Creative Roadmap', price: 899, priceLabel: '$899/project', deliverables: 'Extended strategy + campaign plan' },
      { name: 'Ongoing Strategy Advisory', price: 699, priceLabel: '$699/month', deliverables: 'Monthly optimization & advisory' },
    ],
    bulletsTitle: '30-Day Blueprint Includes:',
    bullets: [
      'Review of up to two social platforms',
      'Research into up to three competitors',
      'Audience and content opportunities',
      'Content pillars and a 30-day roadmap',
      'One strategy consultation',
    ],
    includes:
      '90-Day Roadmap adds longer-term content planning, campaign directions, and a structured creative-testing plan. Ongoing Advisory includes two monthly strategy calls, content recommendations, and a monthly performance review.',
    scope:
      'Not included: Paid advertising execution, media buying, or guaranteed sales.',
    ctaLabel: 'Build My Strategy',
  },
  {
    id: 'ai-product-photography',
    number: '6A',
    title: 'AI Product Photography',
    billingLabel: 'One-time project',
    packages: [
      { name: 'Product Starter', price: 299, priceLabel: '$299', deliverables: '5 AI product images, 1 product', highlighted: true },
      { name: 'Product Growth', price: 499, priceLabel: '$499', deliverables: '10 images, up to 2 products' },
      { name: 'Brand Campaign', price: 899, priceLabel: '$899', deliverables: '20 images, up to 4 products' },
    ],
    includes:
      'Creative direction, realistic studio/lifestyle environments, AI-assisted product compositing, retouching, and final digital-ready exports.',
    scope:
      'Client provides clear product photography and available brand references. AI-generated labels, packaging, and physical details require quality checks; additional reference photos may be needed.',
    ctaLabel: 'Transform My Product',
  },
  {
    id: 'logo-brand-identity',
    number: '6B',
    title: 'Logo Design & Brand Identity',
    billingLabel: 'One-time project',
    packages: [
      {
        name: 'Logo Essentials',
        price: 399,
        priceLabel: '$399',
        deliverables: 'Logo development and variations',
        highlighted: true,
        tierItems: [
          'Discovery questionnaire',
          '2 initial logo directions',
          '1 selected logo refined',
          'Primary and secondary versions',
          '2 revision rounds',
          'Final PNG, PDF, and vector SVG files',
        ],
      },
      {
        name: 'Brand Identity Essentials',
        price: 1299,
        priceLabel: '$1,299',
        deliverables: 'Core visual identity system',
        tierItems: [
          'Everything in Logo Essentials',
          'Brand color system',
          'Typography pairing',
          'Supporting visual elements',
          'Basic brand guidelines',
          '3 branded mockups',
        ],
      },
      {
        name: 'Complete Brand Identity',
        price: 2499,
        priceLabel: '$2,499',
        deliverables: 'Extended brand system & guidelines',
        tierItems: [
          'Brand discovery and creative direction',
          'Complete logo system',
          'Color and typography systems',
          'Supporting patterns/elements',
          'Extended brand guidelines',
          '6 social media templates',
          '5 branded mockups',
          'Up to 3 revision rounds',
        ],
      },
    ],
    includes:
      'Dedicated brand discovery, vector production files, and structured visual documentation tailored to your selected tier.',
    scope:
      'Trademark registration, custom typeface licensing, and physical print production are not included.',
    ctaLabel: 'Build My Brand Identity',
  },
];

export const CALCULATOR_CATEGORIES = [
  {
    id: 'ai-product-photography',
    code: '6A',
    name: 'AI Product Photography',
    categoryGroup: 'Category 6A • Product Visuals',
    tiers: [
      { id: 'starter', name: 'Product Starter (5 images, 1 product)', price: 299, billing: 'one-time', unitLabel: 'project' },
      { id: 'growth', name: 'Product Growth (10 images, up to 2 products)', price: 499, billing: 'one-time', unitLabel: 'project' },
      { id: 'campaign', name: 'Brand Campaign (20 images, up to 4 products)', price: 899, billing: 'one-time', unitLabel: 'project' },
    ],
  },
  {
    id: 'logo-brand-identity',
    code: '6B',
    name: 'Logo Design & Brand Identity',
    categoryGroup: 'Category 6B • Brand Identity',
    tiers: [
      { id: 'logo', name: 'Logo Essentials', price: 399, billing: 'one-time', unitLabel: 'project' },
      { id: 'identity-essentials', name: 'Brand Identity Essentials', price: 1299, billing: 'one-time', unitLabel: 'project' },
      { id: 'complete-identity', name: 'Complete Brand Identity', price: 2499, billing: 'one-time', unitLabel: 'project' },
    ],
  },
  {
    id: 'ai-ugc-video-ads',
    code: '01',
    name: 'AI UGC-Style Video Ads',
    categoryGroup: 'Video & Ads',
    tiers: [
      { id: 'launch', name: 'Launch (3 AI video ads)', price: 499, billing: 'one-time', unitLabel: 'batch' },
      { id: 'growth', name: 'Growth (6 AI video ads)', price: 899, billing: 'one-time', unitLabel: 'batch' },
      { id: 'scale', name: 'Scale (12 AI video ads)', price: 1699, billing: 'one-time', unitLabel: 'batch' },
    ],
  },
  {
    id: 'ai-content-creation',
    code: '02',
    name: 'AI Content Creation',
    categoryGroup: 'Visual Content',
    tiers: [
      { id: 'essential', name: 'Essential (8 branded visuals)', price: 399, billing: 'monthly', unitLabel: 'month' },
      { id: 'growth', name: 'Growth (14 branded visuals)', price: 599, billing: 'monthly', unitLabel: 'month' },
      { id: 'premium', name: 'Premium (22 branded visuals)', price: 899, billing: 'monthly', unitLabel: 'month' },
    ],
  },
  {
    id: 'social-media-management',
    code: '03',
    name: 'Social Media Management',
    categoryGroup: 'Managed Growth',
    tiers: [
      { id: 'essential', name: 'Essential (8 static + 2 video edits)', price: 799, billing: 'monthly', unitLabel: 'month' },
      { id: 'growth', name: 'Growth (12 static + 4 video edits)', price: 1499, billing: 'monthly', unitLabel: 'month' },
      { id: 'scale', name: 'Scale (16 static + 8 video edits)', price: 2499, billing: 'monthly', unitLabel: 'month' },
    ],
  },
  {
    id: 'short-form-video-editing',
    code: '04',
    name: 'Short-Form Video Editing',
    categoryGroup: 'Video Editing',
    tiers: [
      { id: 'single', name: 'Single Video (1 edited short)', price: 75, billing: 'one-time', unitLabel: 'video' },
      { id: 'creator', name: 'Creator Pack (8 edited shorts)', price: 499, billing: 'monthly', unitLabel: 'month' },
      { id: 'growth', name: 'Growth Pack (16 edited shorts)', price: 899, billing: 'monthly', unitLabel: 'month' },
    ],
  },
  {
    id: 'social-media-marketing-strategy',
    code: '05',
    name: 'Social Media Marketing & Strategy',
    categoryGroup: 'Strategy',
    tiers: [
      { id: 'blueprint', name: '30-Day Growth Blueprint', price: 499, billing: 'one-time', unitLabel: 'project' },
      { id: 'roadmap', name: '90-Day Creative Roadmap', price: 899, billing: 'one-time', unitLabel: 'project' },
      { id: 'advisory', name: 'Ongoing Strategy Advisory', price: 699, billing: 'monthly', unitLabel: 'month' },
    ],
  },
];

export const MONTHLY_GROWTH_PACKAGES = [
  {
    id: 'essential',
    name: 'ESSENTIAL',
    price: '$799',
    period: '/month',
    badge: null,
    highlighted: false,
    description: 'For businesses building a professional social presence.',
    features: [
      '8 custom static social posts',
      '2 short-form video edits',
      '1 social platform',
      'Monthly content calendar',
      'Captions and scheduling',
      'Monthly performance report',
      'One revision round per asset',
    ],
    ctaLabel: 'Choose Essential',
  },
  {
    id: 'growth',
    name: 'GROWTH',
    price: '$1,499',
    period: '/month',
    badge: 'RECOMMENDED GROWTH PLAN',
    highlighted: true,
    description: 'For brands ready to build a stronger, more consistent content presence.',
    features: [
      '12 custom static social posts',
      '4 short-form video edits',
      'Up to 2 social platforms',
      'Monthly content strategy',
      'Captions and scheduling',
      'Monthly performance report',
      '1 monthly strategy call',
      'Two revision rounds per asset',
    ],
    ctaLabel: 'Choose Growth',
  },
  {
    id: 'scale',
    name: 'SCALE',
    price: '$2,499',
    period: '/month',
    badge: null,
    highlighted: false,
    description:
      'For established brands needing more creative output and coordinated social management.',
    features: [
      '16 custom static social posts',
      '8 short-form video edits',
      'Up to 3 social platforms',
      'Monthly creative strategy',
      'Content calendar and scheduling',
      'Up to 5 hours of community support monthly',
      'Monthly performance reporting',
      '2 strategy/review calls',
      'Priority production planning',
    ],
    ctaLabel: 'Choose Scale',
  },
];

export const PACKAGE_NOTES = [
  'All creative quantities refer to unique deliverables, not repeated publishing across platforms. Short-form editing assumes client-provided footage.',
  'AI UGC video generation, full brand identity work, AI product photoshoots, filming, paid ads management, and advertising budgets are excluded unless explicitly listed in a custom agreement.',
];

export const PRICING_FAQS = [
  {
    q: 'Can I purchase a single service?',
    a: 'Absolutely. Choose an individual creative service or combine offerings into a custom package.',
  },
  {
    q: 'Do you offer custom monthly plans?',
    a: "Yes. Tell us what your brand needs and we'll create a tailored proposal.",
  },
  {
    q: 'Are revisions included?',
    a: 'Yes. Each service includes a defined revision allowance based on its package.',
  },
  {
    q: 'Are your video ads made with real people?',
    a: 'Our AI UGC-style ads may feature synthetic presenters and AI-generated visuals. Real creator production is a separate service and is not implied by these packages.',
  },
  {
    q: 'Who owns the final creative work?',
    a: 'Commercial usage and transfer of applicable rights are defined in the project agreement, subject to third-party licenses and relevant AI-generated content limitations.',
  },
  {
    q: 'Do your prices include advertising spend?',
    a: 'No. Advertising spend and paid campaign management are separate from creative production.',
  },
  {
    q: 'Are results guaranteed?',
    a: 'We focus on professional creative execution and strategic recommendations. Sales, reach, ROAS, and other business outcomes cannot be guaranteed.',
  },
];
