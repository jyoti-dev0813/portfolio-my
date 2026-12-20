export const PROJECT_FILTERS = [
  'All Projects',
  'Web Development',
  '3D Websites',
  'Dashboards',
  'E-commerce',
  'Creative Websites',
] as const

export type ProjectFilter = (typeof PROJECT_FILTERS)[number]

export type Project = {
  slug: string
  title: string
  category: string
  filters: ProjectFilter[]
  description: string
  details: string[]
  tech: string[]
  live: string
  github?: string
  featured: boolean
  image?: string
  preview: {
    from: string
    to: string
    accent: string
    motif: string
  }
}

export const PROJECTS: Project[] = [
  {
    slug: 'aurelia-estate',
    title: 'Aurelia Estate',
    category: 'Luxury Real Estate',
    filters: ['Web Development', 'Creative Websites'],
    description:
      'Premium real estate website with elegant property presentation and modern interface.',
    details: [
      'Presents private residences with a quiet, editorial layout.',
      'Highlights selected homes, locations and a discreet enquiry experience.',
    ],
    tech: ['TypeScript'],
    live: 'https://estateaurelia.netlify.app/',
    github: 'https://github.com/jyoti-dev0813/Aurelia-Estate',
    featured: true,
    image: '/projects/aurelia-estate.jpg',
    preview: { from: '#1c140c', to: '#3d2a16', accent: '#e8c872', motif: 'estate' },
  },
  {
    slug: 'noire-fashion',
    title: 'Noire Fashion',
    category: 'Luxury E-commerce',
    filters: ['E-commerce', 'Creative Websites', '3D Websites'],
    description:
      'Luxury fashion e-commerce website with premium visual styling and product presentation.',
    details: [
      'A dark atelier storefront with campaign imagery and a short seasonal edit.',
      'Includes a 3D studio presentation alongside product storytelling.',
    ],
    tech: ['TypeScript', 'Next.js'],
    live: 'https://noire-fashi.netlify.app/',
    github: 'https://github.com/jyoti-dev0813/noire-fashion',
    featured: true,
    image: '/projects/noire-fashion.jpg',
    preview: { from: '#0b0b0d', to: '#2a2420', accent: '#f4efe6', motif: 'fashion' },
  },
  {
    slug: 'solaris',
    title: 'Solaris',
    category: 'Energy Dashboard',
    filters: ['Dashboards', 'Web Development'],
    description: 'Solar energy dashboard and monitoring experience.',
    details: [
      'Energy intelligence interface for demand and solar generation forecasting.',
      'Presents operational metrics, model comparison and sustainability insights from a demo dataset.',
    ],
    tech: ['TypeScript'],
    live: 'https://solaris-solardashboard.netlify.app/',
    github: 'https://github.com/jyoti-dev0813/Solaris',
    featured: true,
    image: '/projects/solaris.jpg',
    preview: { from: '#07141c', to: '#12384a', accent: '#7dd3fc', motif: 'solar' },
  },
  {
    slug: 'admin-dashboard',
    title: 'Admin Dashboard',
    category: 'Admin Product UI',
    filters: ['Dashboards', 'Web Development'],
    description: 'Modern administrative dashboard with professional data presentation.',
    details: [
      'Commercial-style admin shell with modules for users, products, orders and analytics.',
      'Includes light and dark themes and reusable interface components.',
    ],
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'React Router', 'Recharts', 'TanStack Table', 'Zustand'],
    live: 'https://admindashboard-product.netlify.app/',
    github: 'https://github.com/jyoti-dev0813/Admin-Dashboard-product',
    featured: false,
    image: '/projects/admin-dashboard.jpg',
    preview: { from: '#0d1224', to: '#1b2750', accent: '#8b7cff', motif: 'admin' },
  },
  {
    slug: 'disruptive-doctors',
    title: 'Disruptive Doctors',
    category: 'Healthcare Platform',
    filters: ['Web Development'],
    description: 'Healthcare web app with type-safe API integration and a design-system-aligned component library.',
    details: [
      'Career platform for doctors covering learning, referrals, jobs and community programmes.',
      'Built with TypeScript, React, Redux Toolkit, Shadcn UI and Framer Motion transitions.',
    ],
    tech: ['TypeScript', 'React.js', 'Redux Toolkit', 'Shadcn UI', 'Framer Motion'],
    live: 'https://disruptive-doctors.com/',
    featured: false,
    image: '/projects/disruptive-doctors.jpg',
    preview: { from: '#0c1a18', to: '#16352f', accent: '#86efac', motif: 'health' },
  },
  {
    slug: 'milieu',
    title: 'Milieu Solar',
    category: 'Live Solar Website',
    filters: ['Web Development'],
    description: 'Live company website for Milieu Solar, presenting solar solutions for homes and businesses in Malaysia.',
    details: [
      'Published at milieu.com.my, with milieusolar.com opening the same live site.',
      'Presents solar services, featured installations and a quote request for commercial, industrial and residential clients.',
      'Resume work also includes a real-time solar monitoring dashboard with Recharts, Redux Toolkit and React Query.',
    ],
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Redux Toolkit', 'React Query', 'Recharts'],
    live: 'https://milieu.com.my/',
    featured: true,
    image: '/projects/milieu-solar-live.jpg',
    preview: { from: '#102016', to: '#1f3d28', accent: '#facc15', motif: 'solar' },
  },
  {
    slug: 'venue-marketplace',
    title: 'Venue Marketplace',
    category: 'Live E-commerce',
    filters: ['E-commerce', 'Web Development'],
    description: 'Live online marketplace for fashion, electronics, home and everyday products.',
    details: [
      'Published at venuemarketplace.com as a working storefront with search, departments and product browsing.',
      'Shoppers can browse categories such as fashion, beauty, home, sports and electronics.',
    ],
    tech: [],
    live: 'https://venuemarketplace.com/',
    featured: true,
    image: '/projects/venue-marketplace.jpg',
    preview: { from: '#1a1020', to: '#3a2450', accent: '#e9d5ff', motif: 'fashion' },
  },
  {
    slug: 'nexora-dashboard',
    title: 'Nexora Dashboard',
    category: 'Workspace Dashboard',
    filters: ['Dashboards', 'Web Development'],
    description: 'Modern dashboard interface and data-focused experience.',
    details: [
      'Workspace home for projects, documents and workflows, with empty states until records exist.',
    ],
    tech: ['TypeScript'],
    live: 'https://nexoradashboard-product.netlify.app/',
    github: 'https://github.com/jyoti-dev0813/Nexora',
    featured: false,
    preview: { from: '#101018', to: '#242038', accent: '#c4b5fd', motif: 'admin' },
  },
  {
    slug: 'cosmora',
    title: 'Cosmora',
    category: '3D Solar Experience',
    filters: ['3D Websites', 'Creative Websites'],
    description: 'Creative 3D solar-themed website with immersive visual presentation.',
    details: [
      'Interactive observatory experience covering stars, planets, nebulae and notable space discoveries.',
      'Uses live schematic visuals rather than photographic plates.',
    ],
    tech: ['TypeScript', 'Next.js'],
    live: 'https://cosmora-star-solar.netlify.app/',
    github: 'https://github.com/jyoti-dev0813/Cosmora',
    featured: true,
    image: '/projects/cosmora.jpg',
    preview: { from: '#050510', to: '#1a1040', accent: '#f0abfc', motif: 'cosmos' },
  },
  {
    slug: 'cafe-website',
    title: 'Cafe Website',
    category: 'Hospitality Website',
    filters: ['Creative Websites', '3D Websites'],
    description: 'Creative cafe website with immersive presentation.',
    details: [
      'NOIRÉ cafe experience with menu, interiors and a reservation request flow.',
    ],
    tech: ['TypeScript', 'Next.js'],
    live: 'https://cafeee-websitee.netlify.app/',
    github: 'https://github.com/jyoti-dev0813/Cafe-website',
    featured: false,
    image: '/projects/cafe-website.jpg',
    preview: { from: '#1a100c', to: '#3b2418', accent: '#fdba74', motif: 'cafe' },
  },
  {
    slug: 'apix-motor',
    title: 'Apix Motor',
    category: 'Automotive Website',
    filters: ['3D Websites', 'Creative Websites'],
    description: 'Premium automotive website experience.',
    details: [
      'Studio presentation for a fictional electric performance brand, with a procedural 3D vehicle model.',
    ],
    tech: ['TypeScript'],
    live: 'https://apixmotor.netlify.app/',
    github: 'https://github.com/jyoti-dev0813/ApixTower',
    featured: false,
    image: '/projects/apix-motor.jpg',
    preview: { from: '#0a0c10', to: '#1c2430', accent: '#93c5fd', motif: 'auto' },
  },
  {
    slug: 'lightship',
    title: 'Lightship',
    category: 'Brand Website',
    filters: ['Creative Websites', 'Web Development'],
    description: 'Lightship brand website presenting electric road-trip travel.',
    details: ['Focuses on the Lightship product story and outdoor travel positioning.'],
    tech: [],
    live: 'https://lightship-clone-gold.vercel.app/',
    featured: false,
    preview: { from: '#10160f', to: '#243024', accent: '#bef264', motif: 'travel' },
  },
  {
    slug: 'sunflix',
    title: 'Sunflix',
    category: 'Streaming Interface',
    filters: ['Web Development', 'Creative Websites'],
    description: 'OTT-style streaming homepage with featured titles and trending rows.',
    details: ['Presents a cinematic catalogue layout with a featured title and browsing rows.'],
    tech: [],
    live: 'https://sunflix-sooty.vercel.app/',
    featured: false,
    preview: { from: '#14080c', to: '#3b1020', accent: '#fb7185', motif: 'stream' },
  },
  {
    slug: 'the-fit-club',
    title: 'The Fit Club',
    category: 'Fitness Website',
    filters: ['Web Development'],
    description: 'Fitness club website presenting training programmes and membership plans.',
    details: ['Includes programme categories and plan options for a gym brand.'],
    tech: [],
    live: 'https://the-fit-club-kohl.vercel.app/',
    featured: false,
    preview: { from: '#14110a', to: '#2f2610', accent: '#fbbf24', motif: 'fit' },
  },
  {
    slug: 'birthday-website',
    title: 'Birthday Website',
    category: 'Celebration Page',
    filters: ['Creative Websites'],
    description: 'Interactive birthday greeting website with a cake-cutting moment.',
    details: ['A single-page celebration experience built around a birthday message.'],
    tech: [],
    live: 'https://birthday-ashy-eight-90.vercel.app/',
    featured: false,
    preview: { from: '#1a0d18', to: '#3d1a36', accent: '#f9a8d4', motif: 'party' },
  },
  {
    slug: 'product-store',
    title: 'Product Store',
    category: 'E-commerce Frontend',
    filters: ['E-commerce', 'Web Development'],
    description: 'Frontend product store assessment with a shop layout and contact footer.',
    details: ['Storefront assessment project with a simple retail presentation.'],
    tech: [],
    live: 'https://frontend-product-store-assessment.vercel.app/',
    featured: false,
    preview: { from: '#0e1412', to: '#1d2c28', accent: '#5eead4', motif: 'store' },
  },
]

export function getProject(slug: string) {
  return PROJECTS.find((project) => project.slug === slug)
}
