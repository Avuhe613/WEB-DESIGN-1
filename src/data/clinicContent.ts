/**
 * Noble Eye Clinic — Editable Clinic Content
 * ------------------------------------------
 * Update this single file to customize clinic contact details, services,
 * trust points, team profiles, testimonials, and eye-health articles.
 *
 * Placeholders enclosed in [square brackets] mark information the clinic
 * should supply before going live.
 */

export type PageRoute = 'home' | 'about' | 'services' | 'contact';

export interface OpeningHour {
  day: string;
  hours: string;
}

export interface SocialLink {
  platform: string;
  label: string;
  href: string;
  isPlaceholder: boolean;
}

export interface ClinicInfo {
  name: string;
  tagline: string;
  countryContext: string;
  address: string;
  landmark: string;
  phoneDisplay: string;
  phoneHref: string | null;
  whatsappDisplay: string;
  whatsappHref: string | null;
  emailDisplay: string;
  emailHref: string | null;
  openingHours: OpeningHour[];
  emergencyNote: string;
  mapPlaceholderTitle: string;
  mapPlaceholderDescription: string;
  socialLinks: SocialLink[];
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  overview: string;
  whatToExpect: string[];
  suitedFor: string;
  imageSrc?: string;
  imageAlt?: string;
  ctaLabel: string;
}

export interface TrustPoint {
  number: string;
  title: string;
  description: string;
  isPlaceholderNote?: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  visitContext: string;
  isSample: boolean;
}

export interface EyeHealthArticle {
  id: string;
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  body: string[];
  keyTakeaways: string[];
  isSample: boolean;
}

export interface TeamMember {
  id: string;
  initials: string;
  name: string;
  role: string;
  credentialsPlaceholder: string;
  bio: string;
  isPlaceholder: boolean;
}

/**
 * Clinic contact details and hours.
 * Once real contact details are available, replace the bracketed placeholders
 * and set `phoneHref` (e.g. "tel:+2348000000000"), `whatsappHref`
 * (e.g. "https://wa.me/2348000000000"), and `emailHref`
 * (e.g. "mailto:appointments@example.com").
 */
export const CLINIC_INFO: ClinicInfo = {
  name: 'Noble Eye Clinic',
  tagline: 'Calm, attentive eye care for individuals and families across Nigeria.',
  countryContext: 'Nigeria',
  address: '[Clinic address — Street, Area, City, State]',
  landmark: '[Nearest landmark or directions]',
  phoneDisplay: '[Clinic phone number]',
  phoneHref: null,
  whatsappDisplay: '[Clinic WhatsApp number]',
  whatsappHref: null,
  emailDisplay: '[Clinic email]',
  emailHref: null,
  openingHours: [
    {day: 'Monday – Friday', hours: '[Opening hours, e.g. 8:30 AM – 5:00 PM]'},
    {day: 'Saturday', hours: '[Saturday hours or Closed]'},
    {day: 'Sunday & Public Holidays', hours: '[Closed / By arrangement]'},
  ],
  emergencyNote:
    'For sudden vision loss, eye injury, or severe eye pain, please contact your nearest hospital emergency eye unit immediately.',
  mapPlaceholderTitle: '[Interactive Clinic Map Placeholder]',
  mapPlaceholderDescription:
    'Replace this area with an embedded map once the clinic address is confirmed.',
  socialLinks: [
    {
      platform: 'Instagram',
      label: '[Instagram handle]',
      href: '#contact',
      isPlaceholder: true,
    },
    {
      platform: 'Facebook',
      label: '[Facebook page]',
      href: '#contact',
      isPlaceholder: true,
    },
    {
      platform: 'LinkedIn',
      label: '[LinkedIn profile]',
      href: '#contact',
      isPlaceholder: true,
    },
  ],
};

/**
 * Starter clinic services.
 * Add, reorder, edit, or remove items here to reflect the clinic's actual offerings.
 * Every service also populates the "Service or reason for visit" dropdown on the consultation form.
 */
export const SERVICES: ServiceItem[] = [
  {
    id: 'comprehensive-eye-examination',
    number: '01',
    title: 'Comprehensive Eye Examination',
    shortDescription:
      'Thorough routine checks of visual clarity, eye alignment, and overall ocular health tailored to your daily needs.',
    overview:
      'A comprehensive eye examination looks beyond how clearly you read a chart. During your visit, the clinician reviews your visual comfort, checks how your eyes work together, and evaluates the front and back structures of the eye to help guide appropriate next steps.',
    whatToExpect: [
      'A calm conversation about your day-to-day visual demands and any discomfort you have noticed.',
      'Visual acuity and eye-focusing assessments suited to your age and work.',
      'Front-of-eye and retinal checks using modern clinical lighting and viewing equipment.',
      'Clear, plain-language explanation of findings and practical recommendations for follow-up.',
    ],
    suitedFor:
      'Adults seeking routine check-ups, people experiencing blurred vision or eye fatigue, and anyone who has not had an eye check recently.',
    imageSrc: '/src/assets/images/service_comprehensive_exam_1797717049038.jpg',
    imageAlt:
      'An optometrist calmly conducting a comprehensive slit-lamp eye examination with an adult patient in a bright clinic room.',
    ctaLabel: 'Request an Eye Exam',
  },
  {
    id: 'optometry-vision-testing',
    number: '02',
    title: 'Optometry and Vision Testing',
    shortDescription:
      'Careful prescription assessments for clear distance, intermediate, and near vision for reading, work, and driving.',
    overview:
      'Changes in eyesight often happen gradually. Our optometry and vision testing consultations assess refractive needs such as near-sightedness, far-sightedness, astigmatism, and presbyopia so your prescription supports comfortable vision throughout the day.',
    whatToExpect: [
      'Measurement of your current glasses or visual baseline, if you already wear eyewear.',
      'Step-by-step refraction testing with comfortable lens comparisons.',
      'Checks for reading distance comfort, especially for frequent phone and computer users.',
      'Discussion of suitable lens designs without pressure or rushed decisions.',
    ],
    suitedFor:
      'Students, professionals using digital screens, drivers, and adults noticing squinting or headaches when reading.',
    imageSrc: '/src/assets/images/service_vision_testing_1797717047854.jpg',
    imageAlt:
      'A patient looking through a phoropter during a vision testing consultation in a sunlit optometry room.',
    ctaLabel: 'Book Vision Testing',
  },
  {
    id: 'eye-disease-diagnosis-management',
    number: '03',
    title: 'Eye Disease Diagnosis and Management',
    shortDescription:
      'Attentive evaluation, ongoing monitoring, and referral coordination for common ocular health conditions.',
    overview:
      'Certain eye conditions develop quietly before noticeable symptoms appear. Noble Eye Clinic supports structured screening, clinical assessment, and ongoing monitoring plans, explaining each observation clearly and coordinating specialist referrals when further care is appropriate.',
    whatToExpect: [
      'Review of eye pressure, optic nerve appearance, and surface eye health.',
      'Guidance on managing dry, irritated, or allergy-prone eyes—especially during dusty or Harmattan seasons.',
      'Monitoring schedules tailored to individual clinical findings and follow-up needs.',
      'Timely onward referral support when surgical or sub-specialty ophthalmic evaluation is recommended.',
    ],
    suitedFor:
      'Patients experiencing red, itchy, watery, or dry eyes, individuals with a family history of eye conditions, or those advised to attend routine monitoring visits.',
    ctaLabel: 'Schedule an Assessment',
  },
  {
    id: 'childrens-eye-care',
    number: '04',
    title: 'Children’s Eye Care',
    shortDescription:
      'Patient, friendly eye checks designed to help children feel comfortable while supporting classroom learning and play.',
    overview:
      'Good visual comfort helps children read, write, play, and follow the board with confidence. Our clinic takes a gentle, unhurried approach to children’s visits, working closely with parents and guardians to explain observations clearly and agree on practical care.',
    whatToExpect: [
      'Age-appropriate visual checks using comfortable, engaging methods.',
      'Observation of eye alignment, tracking, and focusing during near tasks.',
      'Parent-friendly discussions without technical jargon.',
      'Support with durable, lightweight children’s eyewear options when glasses are recommended.',
    ],
    suitedFor:
      'Pre-school and school-aged children, including those who sit very close to screens, rub their eyes frequently, or need a routine school-entry check.',
    imageSrc: '/src/assets/images/service_childrens_care_1797717050789.jpg',
    imageAlt:
      'A smiling optometrist helping a young child adjust lightweight eyeglasses inside a welcoming sunlit clinic.',
    ctaLabel: 'Book a Child’s Visit',
  },
  {
    id: 'eyewear-contact-lenses',
    number: '05',
    title: 'Eyewear and Contact Lenses',
    shortDescription:
      'Thoughtful guidance on comfortable frames, everyday protective lenses, and contact lens fitting and care.',
    overview:
      'Choosing eyewear should feel straightforward and personal. We help patients select well-fitting frames and suitable lens coatings for work, driving, and sunlight, as well as contact lens options with clear hygiene and wearing guidance.',
    whatToExpect: [
      'Frame styling and fit assistance matched to comfort and face shape.',
      'Plain-English overview of lens options such as anti-reflective, photochromic, or UV-protective finishes.',
      'Contact lens suitability discussions, fitting support, and safe wear instruction.',
      'Simple follow-up support for minor frame adjustments or wearing questions.',
    ],
    suitedFor:
      'First-time glasses wearers, patients updating an existing prescription, and adults interested in contact lenses or protective sun lenses.',
    imageSrc: '/src/assets/images/service_eyewear_optical_1797717048021.jpg',
    imageAlt:
      'Curated eyeglasses frames neatly displayed on white stone and light oak shelving inside a modern optical area.',
    ctaLabel: 'Ask About Eyewear',
  },
];

/**
 * Editable trust points for "Why choose Noble Eye Clinic?"
 * Intentionally avoids unverified credentials, statistics, awards, or years of experience.
 */
export const TRUST_POINTS: TrustPoint[] = [
  {
    number: '01',
    title: 'Unhurried, Respectful Consultations',
    description:
      'We take time to listen to your concerns, explain what each check is for, and answer questions in clear, everyday language.',
  },
  {
    number: '02',
    title: 'Care for the Whole Family',
    description:
      'From a child’s first check-up to routine adult vision testing and reading support, our space is designed to feel calm for every age.',
  },
  {
    number: '03',
    title: 'Clear Guidance, No Pressure',
    description:
      'Recommendations for eyewear, follow-up visits, or specialist referrals are shared transparently so you can make informed choices.',
  },
  {
    number: '04',
    title: 'Convenient Appointment Requests',
    description:
      'Request your preferred date and contact method online or call the front desk directly—our team follows up personally to confirm availability.',
    isPlaceholderNote: '[Replace or add clinic-specific credentials and registration details here.]',
  },
];

/**
 * Clearly marked sample testimonials.
 * Replace every entry with genuine, consented patient feedback before publishing.
 */
export const SAMPLE_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'sample-1',
    quote:
      '“[Sample feedback placeholder] The team explained every part of my eye check clearly and gave me practical advice for working comfortably on my laptop.”',
    author: '[Patient Name Placeholder]',
    visitContext: 'Sample review · Routine examination',
    isSample: true,
  },
  {
    id: 'sample-2',
    quote:
      '“[Sample feedback placeholder] My child felt relaxed throughout the visit, and the optometrist answered all of our questions patiently without rushing us.”',
    author: '[Parent Name Placeholder]',
    visitContext: 'Sample review · Children’s eye care',
    isSample: true,
  },
  {
    id: 'sample-3',
    quote:
      '“[Sample feedback placeholder] Choosing new frames was calm and straightforward. I appreciated receiving honest guidance on lenses suited to daily driving.”',
    author: '[Patient Name Placeholder]',
    visitContext: 'Sample review · Eyewear fitting',
    isSample: true,
  },
];

/**
 * Editable sample eye-health tips / articles.
 * Written as general educational information for a Nigerian clinic audience.
 */
export const EYE_HEALTH_ARTICLES: EyeHealthArticle[] = [
  {
    id: 'harmattan-eye-comfort',
    category: 'Seasonal Eye Care',
    readTime: '3 min read',
    title: 'Keeping your eyes comfortable during the Harmattan season',
    excerpt:
      'Simple daily habits to reduce dryness, dust irritation, and grittiness when the dry dusty wind picks up.',
    body: [
      'During the Harmattan season across many parts of Nigeria, low humidity and fine airborne dust can leave eyes feeling dry, scratchy, or unusually watery. Even people who do not normally notice eye discomfort may feel irritation outdoors.',
      'Wearing wrap-around sunglasses or clear protective eyewear outside acts as a physical shield against both wind-blown dust and bright glare. Staying well hydrated throughout the day also supports your eye surface.',
      'If dust enters your eye, avoid rubbing it. Instead, rinse gently with clean water or suitable preservative-free lubricating drops recommended by an eye-care professional. Persistent redness, pain, or blurred vision should always be checked in person.',
    ],
    keyTakeaways: [
      'Wear protective sunglasses or clear glasses when outdoors on dusty days.',
      'Avoid rubbing irritated eyes; blink frequently and keep hands clean.',
      'Ask a qualified eye clinician before using medicated eye drops.',
    ],
    isSample: true,
  },
  {
    id: 'screen-strain-breaks',
    category: 'Everyday Habits',
    readTime: '3 min read',
    title: 'Simple ways to ease eye fatigue from phones and laptops',
    excerpt:
      'Practical lighting, distance, and blinking habits for students, office workers, and remote professionals.',
    body: [
      'Long hours on smartphones, tablets, and computers often reduce how frequently we blink, which can leave eyes feeling tired, heavy, or slightly unfocused by late afternoon.',
      'A helpful everyday habit is the 20-20-20 break: every 20 minutes, look at something roughly 20 feet away for about 20 seconds. Positioning your screen slightly below eye level and avoiding strong overhead glare can also make reading feel noticeably easier.',
      'If headaches, squinting, or blurred print continue even after taking regular breaks, a routine vision test can help check whether an updated prescription or lens option might support your daily work.',
    ],
    keyTakeaways: [
      'Pause regularly to look away from close screens and blink fully.',
      'Match screen brightness to the room around you rather than working in the dark.',
      'Arrange a routine check if eye strain keeps returning.',
    ],
    isSample: true,
  },
  {
    id: 'childrens-vision-signs',
    category: 'Family Eye Health',
    readTime: '4 min read',
    title: 'Subtle signs a child may benefit from a routine eye check',
    excerpt:
      'Children rarely mention blurry vision because they assume everyone sees the way they do. Here is what parents can watch for.',
    body: [
      'Young children often adapt silently to visual changes, so parents and teachers are usually the first to notice small clues during homework, reading, or outdoor play.',
      'Common everyday habits worth noting include sitting very close to the television, holding books right up to the face, squinting at the classroom board, tilting the head to read, or frequently rubbing the eyes after school.',
      'A calm, child-friendly eye examination gives parents clear peace of mind—whether it confirms comfortable vision or highlights simple support for classroom learning.',
    ],
    keyTakeaways: [
      'Notice sitting distance, squinting, or frequent eye rubbing during reading.',
      'Ask teachers if your child loses their place when copying from the board.',
      'Keep routine checks friendly and reassuring so children feel comfortable.',
    ],
    isSample: true,
  },
];

/**
 * Placeholder team profiles for the About page.
 * Replace with actual clinician names, qualifications, and portraits when supplied.
 */
export const TEAM_PROFILES: TeamMember[] = [
  {
    id: 'lead-optometrist',
    initials: 'LO',
    name: '[Lead Optometrist Name]',
    role: 'Lead Optometrist',
    credentialsPlaceholder: '[Degrees, OD/registration number to be supplied]',
    bio: 'Placeholder profile — add a short, reassuring introduction covering clinical focus areas and patient-care approach.',
    isPlaceholder: true,
  },
  {
    id: 'ophthalmic-partner',
    initials: 'OC',
    name: '[Clinician / Ophthalmologist Name]',
    role: 'Consulting Eye Specialist',
    credentialsPlaceholder: '[Qualifications and clinic schedule to be supplied]',
    bio: 'Placeholder profile — remove or update to reflect the actual clinical specialists working with Noble Eye Clinic.',
    isPlaceholder: true,
  },
  {
    id: 'optical-coordinator',
    initials: 'PC',
    name: '[Patient Care / Optical Lead Name]',
    role: 'Patient Care & Optical Coordinator',
    credentialsPlaceholder: '[Role summary and eyewear fitting focus]',
    bio: 'Placeholder profile — introduces the front-desk and optical team member who welcomes patients and assists with frames and follow-ups.',
    isPlaceholder: true,
  },
];

/**
 * Clinic story, mission, and care approach for the About page.
 */
export const CLINIC_ABOUT = {
  storyParagraphs: [
    'Noble Eye Clinic is being built around a simple promise: eye care should feel calm, clear, and genuinely welcoming from the moment you walk in or call our front desk.',
    '[Placeholder: Add the clinic’s founding story here — when Noble Eye Clinic opened, who founded it, the community it serves in Nigeria, and what inspired its approach to eye health.]',
  ],
  mission:
    '[Placeholder — confirm official mission statement] To provide attentive, accessible, and patient-centred eye care that helps individuals and families understand their eye health and make informed choices about their vision.',
  careApproach: [
    {
      number: '01',
      title: 'Listen First',
      description:
        'Every appointment begins with understanding your everyday life—reading, driving, work, family history, and what brought you in.',
    },
    {
      number: '02',
      title: 'Examine Thoughtfully',
      description:
        'Routine checks are carried out gently and methodically so you always know what is happening during your visit.',
    },
    {
      number: '03',
      title: 'Explain Clearly',
      description:
        'Observations, lens options, and next steps are shared in straightforward language—never rushed or overly technical.',
    },
  ],
  factsPlaceholder: [
    {label: 'Location', value: '[City & State in Nigeria]'},
    {label: 'Established', value: '[Year clinic opened]'},
    {label: 'Regulatory Registration', value: '[Insert verified registration details]'},
  ],
};

export const PAGE_METADATA: Record<PageRoute, {title: string; description: string}> = {
  home: {
    title: 'Noble Eye Clinic — Thoughtful Eye Care for Every Stage of Life',
    description:
      'Welcome to Noble Eye Clinic. Explore comprehensive eye examinations, vision testing, eye disease management, children’s eye care, and eyewear, and request a consultation.',
  },
  about: {
    title: 'About Noble Eye Clinic — Our Story, Approach & Team',
    description:
      'Learn about Noble Eye Clinic’s patient-focused mission, calm care approach, and clinical team.',
  },
  services: {
    title: 'Eye Care Services — Noble Eye Clinic',
    description:
      'Overview of eye care services at Noble Eye Clinic: comprehensive eye exams, vision testing, eye disease management, children’s eye care, and eyewear.',
  },
  contact: {
    title: 'Contact & Book a Consultation — Noble Eye Clinic',
    description:
      'Contact Noble Eye Clinic or submit a consultation request. View placeholders for clinic phone number, email, opening hours, and location.',
  },
};
