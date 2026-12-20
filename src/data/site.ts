export const SITE = {
  name: 'Jyoti Agarwal',
  shortName: 'Jyoti',
  initials: 'JA',
  title: 'Jyoti Agarwal | Full-Stack Developer & Creative Digital Professional',
  description:
    "Explore Jyoti Agarwal's portfolio featuring full-stack web development, React and Next.js products, interactive 3D websites, UI/UX design, graphic design and digital marketing.",
  positioning:
    'Frontend Engineer | Full-Stack MERN Developer | UI/UX Designer | Graphic Designer | Digital Marketer | Social Media Manager | Content Creator',
  roleLine: 'Developer · Designer · Marketer',
  location: 'India',
  experience: '1+ year',
  email: 'jyotiagarwal.dev@gmail.com',
  freelanceEmail: 'freelancing.jyoti@gmail.com',
  phone: '+91 7417410098',
  whatsapp: '917417410098',
  resumePath: '/resume.pdf',
  portraitPath: '/images/jyoti-agarwal.jpg',
  portraitFacePath: '/images/jyoti-agarwal-face.jpg',
  portraitAlt: 'Portrait of Jyoti Agarwal, full-stack developer and creative digital professional',
  socials: {
    linkedin: 'https://www.linkedin.com/in/jyoti-agarwal-a01663402/',
    instagram: 'https://www.instagram.com/ai.by.jyoti/',
    facebook: 'https://www.facebook.com/share/1CTrBTRkr1/',
    github: 'https://github.com/jyoti-dev0813',
  },
  socialReach: [
    { label: 'LinkedIn', detail: '3k+ connections', href: 'https://www.linkedin.com/in/jyoti-agarwal-a01663402/' },
    { label: 'Facebook', detail: '5k+', href: 'https://www.facebook.com/share/1CTrBTRkr1/' },
    { label: 'Instagram', detail: 'ai.by.jyoti', href: 'https://www.instagram.com/ai.by.jyoti/' },
  ],
} as const

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
] as const

export const ABOUT_HIGHLIGHTS = [
  { label: '1+ Year Experience', detail: 'Production React, Next.js and full-stack product work' },
  { label: 'B.Sc. Computer Science Gold Medalist', detail: 'CCS University, Meerut, 2025' },
  { label: '3 Live Production Applications', detail: 'Healthcare, clean energy and admin products' },
  { label: 'Creative & Digital Expertise', detail: 'UI/UX, graphic design, content and digital growth' },
] as const

export const EDUCATION = [
  {
    title: '10th Standard',
    school: 'K.V. Public School, Meerut',
    year: '2020',
    note: '',
    featured: false,
  },
  {
    title: '12th Standard',
    school: 'K.V. Public School, Meerut',
    year: '2022',
    note: '',
    featured: false,
  },
  {
    title: 'Bachelor of Science – Computer Science',
    school: 'Chaudhary Charan Singh University, Meerut',
    year: 'Aug 2022 – Jul 2025',
    note: 'Gold Medalist & University Topper',
    featured: true,
  },
  {
    title: 'Master of Computer Applications (MCA)',
    school: 'Mangalayatan University · Distance Learning',
    year: 'Expected 2027',
    note: 'Currently pursuing',
    featured: false,
  },
] as const

export const EXPERIENCE_HIGHLIGHTS = [
  'Production React and Next.js frontends',
  'Full-stack MERN development',
  'TypeScript component architecture',
  'REST API integration',
  'Dashboard and admin interfaces',
  'UI/UX and graphic design',
  'Digital marketing and social media',
  'Content creation',
  'Remote team collaboration',
  'WCAG 2.1 accessibility',
] as const

export const EXPERIENCE = [
  {
    role: 'Frontend Engineer',
    company: 'Segwitz Sdn Bhd',
    location: 'Remote, Malaysia',
    period: 'Dec 2025 – Present',
    note: 'Promoted from Intern',
    points: [
      'Engineered complete production frontends for 3 live applications — Milieu Solar, Disruptive Doctors, and a multi-vendor admin panel — serving real end users.',
      'Built and maintained a reusable TypeScript component library using Shadcn UI, cutting feature development time by 25% across all three projects.',
      'Optimized API interactions and reduced unnecessary re-renders using React.memo and React Query caching.',
    ],
  },
  {
    role: 'Frontend Engineer Intern',
    company: 'Segwitz Sdn Bhd',
    location: 'Remote, Malaysia',
    period: 'Jul 2025 – Nov 2025',
    note: '',
    points: [
      'Built responsive UI components from Figma designs and integrated backend REST APIs.',
      'Refactored legacy components into reusable modules and applied WCAG 2.1 accessibility standards.',
      'Delivered production-ready features from week one in a fully remote team.',
    ],
  },
] as const

export const ACHIEVEMENTS = [
  'Gold Medalist and University Topper, B.Sc. Computer Science, 2025.',
  'Shipped 3 production applications with real users across healthcare and clean energy.',
  'Type-safe frontend work with reusable component systems and accessibility standards.',
  'Creative practice across UI/UX, graphic design, content and digital marketing.',
] as const
