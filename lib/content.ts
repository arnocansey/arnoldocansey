export type ProjectCategory = 'web' | 'design';

export interface SocialLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface ProjectLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface ProjectItem {
  slug: string;
  title: string;
  category: ProjectCategory;
  image: string;
  stack: string[];
  summary: string;
  challenge: string;
  solution: string;
  impact: string;
  role: string;
  year: string;
  featured?: boolean;
  links: ProjectLink[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  readingTime: string;
  tags: string[];
  content: string[];
}

export const site = {
  name: 'Arnold Ocansey',
  shortName: 'AO',
  title: 'Full Stack Developer and Graphic Designer',
  website: 'https://ocanseystechnologies.vercel.app/',
  location: 'Accra, Ghana',
  email: 'arnocansey1243@gmail.com',
  phone: '+233 available on request',
  description:
    'I design and build clear, reliable digital products across web engineering, internal tools, and visual identity systems.',
  longDescription:
    'My work sits at the intersection of product thinking, full stack development, and design. I enjoy taking a rough idea, shaping it into a practical system, and polishing the final experience so it feels trustworthy and easy to use.',
  availability:
    'Available for freelance projects, product design support, and software engineering roles.',
  resumeFile: '/Arnold-Ocansey-Resume.txt',
};

export const socialLinks: SocialLink[] = [
  { label: 'Email', href: `mailto:${site.email}` },
  { label: 'Website', href: site.website, external: true },
  { label: 'GitHub', href: 'https://github.com/arnocansey', external: true },
  { label: 'Location', href: 'https://maps.google.com/?q=Accra%2C+Ghana', external: true },
];

export const services = [
  'Full stack web application development',
  'Internal tools and dashboard interfaces',
  'Frontend architecture and responsive UI systems',
  'Branding support and product visual design',
];

export const skills = {
  frontend: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Responsive Design'],
  backend: ['Node.js', 'Express', 'REST APIs', 'Authentication', 'System Design'],
  data: ['PostgreSQL', 'Prisma', 'Data Modeling', 'Operational Dashboards'],
  design: ['UI Design', 'Brand Identity', 'Visual Systems', 'Figma', 'Creative Direction'],
};

export const projectCategories: { label: string; value: ProjectCategory | 'all' }[] = [
  { label: 'All Work', value: 'all' },
  { label: 'Web Products', value: 'web' },
  { label: 'Design Work', value: 'design' },
];

export const projects: ProjectItem[] = [
  {
    slug: 'no-bed-syndrome-tracker',
    title: 'No Bed Syndrome Tracker',
    category: 'web',
    image: '/projects/no-bed-syndrome-tracker.svg',
    stack: ['Next.js', 'Express', 'JWT Auth', 'PostgreSQL'],
    summary:
      'A healthcare bed-management platform built to track live bed availability and coordinate patient transfers between emergency and specialist wards.',
    challenge:
      'Manual ward tracking made transfers slow and error-prone, with a real risk of lost patient context during handoffs.',
    solution:
      'The product combines a high-speed frontend with an Express backend, transactional transfer logic, triage-based request handling, live request polling, and bed-state visibility for ward managers.',
    impact:
      'The result is a clearer operational workflow for bed assignment, safer transfer sequencing, and better visibility across admissions, cleaning states, and transfer approvals.',
    role: 'Product design, frontend development, and workflow shaping',
    year: '2026',
    featured: true,
    links: [
      { label: 'Case Study', href: '/projects/no-bed-syndrome-tracker' },
      { label: 'Live Demo', href: 'https://nbs-tracker-frontend.vercel.app/login', external: true },
    ],
  },
  {
    slug: 'school-management-system',
    title: 'School Management System',
    category: 'web',
    image: '/projects/school-management-system.svg',
    stack: ['Next.js', 'Express API', 'Prisma', 'PostgreSQL'],
    summary:
      'A production-oriented multi-tenant SaaS platform where multiple schools operate independently inside one system.',
    challenge:
      'School software needs to support administration, academics, finance, attendance, and permissions without losing tenant isolation or operational clarity.',
    solution:
      'This project uses a layered architecture with tenant-aware services, JWT auth, RBAC, Prisma-backed modules, onboarding flows, and analytics-oriented dashboards built for different school roles.',
    impact:
      'It creates a stronger foundation for a scalable SaaS school platform, with school-scoped data, subscription logic, audit logs, and structured modules for future expansion.',
    role: 'Frontend architecture, interface design, and product implementation',
    year: '2026',
    featured: true,
    links: [{ label: 'Case Study', href: '/projects/school-management-system' }],
  },
  {
    slug: 'church-connect',
    title: 'Church Connect',
    category: 'web',
    image: '/projects/church-connect.svg',
    stack: ['React', 'Express', 'Prisma', 'Community Platform'],
    summary:
      'A church community platform covering events, ministries, sermons, prayer requests, dashboards, and member-facing engagement flows.',
    challenge:
      'Church communication and follow-up often live across disconnected tools, making it harder to manage events, care, and community participation in one place.',
    solution:
      'The platform brings together public-facing pages, member dashboards, prayer support, ministry detail views, event management, and admin workflows inside one structured product experience.',
    impact:
      'It helps turn scattered ministry processes into a more unified digital ecosystem that supports both administrators and everyday members.',
    role: 'Product planning, visual design, and implementation',
    year: '2026',
    links: [{ label: 'Case Study', href: '/projects/church-connect' }],
  },
  {
    slug: 'bitehub',
    title: 'BiteHub',
    category: 'web',
    image: '/projects/bitehub.svg',
    stack: ['Monorepo', 'Express', 'Next.js Admin', 'Expo Apps'],
    summary:
      'A multi-tenant food delivery platform spanning customer, vendor, rider, admin, and backend systems inside one product ecosystem.',
    challenge:
      'Marketplace delivery products need strong coordination across customer ordering, vendor operations, riders, admin visibility, and real-time backend workflows.',
    solution:
      'BiteHub is structured as a monorepo with a TypeScript backend, Socket.IO foundations, an admin dashboard, and separate mobile apps for customers, vendors, and riders.',
    impact:
      'The platform direction supports scalable marketplace operations, live order flows, role-specific interfaces, and a stronger operational backbone for delivery logistics.',
    role: 'UI design and frontend implementation',
    year: '2026',
    links: [{ label: 'Case Study', href: '/projects/bitehub' }],
  },
  {
    slug: 'brand-identity-systems',
    title: 'Brand Identity Systems',
    category: 'design',
    image: '/projects/brand-identity-systems.svg',
    stack: ['Branding', 'Logo Design', 'Visual Direction'],
    summary:
      'Identity explorations built to help products and organizations communicate with more confidence and consistency.',
    challenge:
      'Brands often need a more cohesive system, not just a one-off logo mark.',
    solution:
      'I approach identity as a full communication system including typography, tone, layout behavior, and supporting assets.',
    impact:
      'This creates a stronger foundation for websites, campaigns, and product surfaces to feel connected.',
    role: 'Brand strategy and visual design',
    year: '2025',
    featured: true,
    links: [{ label: 'Case Study', href: '/projects/brand-identity-systems' }],
  },
  {
    slug: 'event-visual-packages',
    title: 'Event Visual Packages',
    category: 'design',
    image: '/projects/event-visual-packages.svg',
    stack: ['Print Design', 'Stage Visuals', 'Campaign Assets'],
    summary:
      'Coordinated visual packages for events, including flyers, screens, badges, and directional assets.',
    challenge:
      'Event materials need to feel unified across both digital promotion and on-site communication.',
    solution:
      'I create systems that carry one visual language across announcement graphics, signage, and presentation surfaces.',
    impact:
      'That consistency helps events feel more intentional and easier to navigate.',
    role: 'Visual systems and event asset design',
    year: '2025',
    links: [{ label: 'Case Study', href: '/projects/event-visual-packages' }],
  },
];

export const testimonials = [
  {
    quote:
      'References and testimonials are available on request while this portfolio is being updated with more client-facing case studies.',
    author: 'Portfolio Note',
    role: 'Current status',
  },
];

export const blogPosts: BlogPost[] = [
  {
    slug: 'designing-interfaces-for-operational-clarity',
    title: 'Designing Interfaces for Operational Clarity',
    excerpt:
      'What changes when a product is used under pressure, and why calm interface decisions matter in workflow-heavy systems.',
    publishedAt: '2026-04-04',
    readingTime: '4 min read',
    tags: ['Product Design', 'Operations', 'UI'],
    content: [
      'Operational products are rarely judged by novelty. They are judged by how quickly a user can understand what matters and act without second-guessing.',
      'When I work on dashboards or admin-heavy tools, I spend a lot of time reducing noise. Good spacing, strong labels, and visible priority states are often more valuable than adding another panel.',
      'The design goal is simple: help the right person make the next decision with less friction.',
    ],
  },
  {
    slug: 'from-branding-to-product-interfaces',
    title: 'From Branding to Product Interfaces',
    excerpt:
      'Why brand thinking still matters after the logo is done, especially when a product needs to feel consistent across screens.',
    publishedAt: '2026-03-26',
    readingTime: '3 min read',
    tags: ['Branding', 'Product', 'Design Systems'],
    content: [
      'A visual identity becomes more useful when it shapes interface behavior, not just marketing assets.',
      'Type scale, spacing rhythm, color restraint, and icon tone all influence whether a product feels coherent.',
      'I like working across both brand and interface layers because it keeps the final product from feeling assembled in disconnected pieces.',
    ],
  },
  {
    slug: 'building-portfolio-projects-that-explain-the-work',
    title: 'Building Portfolio Projects That Explain the Work',
    excerpt:
      'A portfolio is stronger when it communicates thinking, tradeoffs, and outcomes instead of only listing tools.',
    publishedAt: '2026-03-15',
    readingTime: '5 min read',
    tags: ['Career', 'Portfolio', 'Writing'],
    content: [
      'Project pages should answer a few basic questions fast: what was the problem, what did you do, and why did it matter.',
      'Screenshots and tech stacks are helpful, but the strongest case studies also show decision-making.',
      'That is the kind of portfolio I am building here: less decoration for its own sake, more clarity about the value behind the work.',
    ],
  },
];

export const navigation = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/blog', label: 'Journal' },
  { href: '/contact', label: 'Contact' },
];

export function getFeaturedProjects() {
  return projects.filter((project) => project.featured);
}

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getBlogPostBySlug(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
