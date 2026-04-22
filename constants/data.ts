import { User, Code, Layers, Mail } from 'lucide-react';

export interface ProjectItem {
  title: string;
  category: string;
  description: string;
  type: 'web' | 'design';
}

export interface SocialLink {
  name: string;
  url: string;
  displayName: string;
}

// ===== PERSONAL INFORMATION =====
export const PERSONAL_INFO = {
  name: "Arnold Ocansey",
  title: "FULL STACK DEVELOPER GRAPHIC DESIGNER",
  description:
    "I design and build practical digital products with a focus on clean interfaces, maintainable systems, and user-centered problem solving.",
  systemVersion: "1.2.0",
};

// ===== NAVIGATION ITEMS =====
export const NAV_ITEMS = [
  { id: 'home', label: 'OVERVIEW', icon: User },
  { id: 'web', label: 'DEV_LOG', icon: Code },
  { id: 'design', label: 'GRAPHICS', icon: Layers },
  { id: 'contact', label: 'CONTACT', icon: Mail },
];

// ===== WEB PROJECTS =====
export const WEB_PROJECTS: ProjectItem[] = [
  {
    title: "No Bed Syndrome Tracker",
    category: "PostgreSQL / Express / React / Node",
    description:
      "A healthcare operations platform that helps teams monitor bed availability and coordinate patient transfers between emergency and specialist wards.",
    type: "web"
  },
  {
    title: "School Management System",
    category: "Next.js / TypeScript / Dashboard UX",
    description:
      "An academic management system focused on day-to-day school workflows, administrative visibility, and clear role-based experiences.",
    type: "web"
  },
  {
    title: "BiteHub",
    category: "E-commerce / Ordering / Responsive UI",
    description:
      "A food ordering product concept built around fast browsing, simple checkout flows, and a modern mobile-first storefront experience.",
    type: "web"
  },
  {
    title: "Church Connect",
    category: "Community Platform / Full Stack",
    description:
      "A connected platform for church communication, membership management, and digital coordination across ministries and events.",
    type: "web"
  }
];

// ===== DESIGN PROJECTS =====
export const DESIGN_PROJECTS: ProjectItem[] = [
  {
    title: "Brand Identity Systems",
    category: "Branding",
    description:
      "Logo exploration, visual direction, and supporting brand assets built to give products and organizations a more consistent voice.",
    type: "design"
  },
  {
    title: "Social Campaign Graphics",
    category: "Marketing Design",
    description:
      "Digital promo assets created for announcements, launches, and community engagement across social and web channels.",
    type: "design"
  },
  {
    title: "Event Visual Packages",
    category: "Print / Event Assets",
    description:
      "Coordinated event visuals including stage screens, flyers, badges, and signage designed for clarity and atmosphere.",
    type: "design"
  },
  {
    title: "UI Mockups and Concepts",
    category: "UI/UX",
    description:
      "Interface concepts focused on structure, hierarchy, and visual polish before product development moves into implementation.",
    type: "design"
  }
];

// ===== SOCIAL LINKS =====
export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "GITHUB",
    url: "https://github.com/arnocansey",
    displayName: "GitHub"
  },
  {
    name: "EMAIL",
    url: "mailto:arnocansey1243@gmail.com",
    displayName: "arnocansey1243@gmail.com"
  },
  {
    name: "LOCATION",
    url: "https://maps.google.com/?q=Accra%2C+Ghana",
    displayName: "Accra, Ghana"
  }
];
