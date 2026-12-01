import type { SkillCategory } from "@/types/content";

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    label: {
      en: "Programming Languages",
      id: "Bahasa Pemrograman",
    },
    description: {
      en: "Core languages used across frontend interfaces, backend services, and automation scripts.",
      id: "Bahasa utama untuk antarmuka frontend, layanan backend, dan skrip otomasi.",
    },
    items: [
      { id: "javascript", name: "JavaScript" },
      { id: "typescript", name: "TypeScript" },
      { id: "python", name: "Python" },
      { id: "php", name: "PHP" },
    ],
  },
  {
    id: "frontend",
    label: {
      en: "Frontend",
      id: "Frontend",
    },
    description: {
      en: "Component-driven interfaces focused on typography, accessibility, and fast page loads.",
      id: "Antarmuka berbasis komponen dengan fokus pada tipografi, aksesibilitas, dan kecepatan muat.",
    },
    items: [
      { id: "react", name: "React" },
      { id: "nextjs", name: "Next.js" },
      { id: "tailwindcss", name: "Tailwind CSS" },
    ],
  },
  {
    id: "backend",
    label: {
      en: "Backend",
      id: "Backend",
    },
    description: {
      en: "API design, authentication, input validation, and structured business logic.",
      id: "Perancangan API, autentikasi, validasi masukan, dan logika bisnis terstruktur.",
    },
    items: [
      { id: "nodejs", name: "Node.js" },
      { id: "expressjs", name: "Express.js" },
      { id: "laravel", name: "Laravel" },
    ],
  },
  {
    id: "database",
    label: {
      en: "Database",
      id: "Basis Data",
    },
    description: {
      en: "Schema modeling and querying across relational and document-oriented stores.",
      id: "Pemodelan skema dan kueri pada basis data relasional maupun dokumen.",
    },
    items: [
      { id: "postgresql", name: "PostgreSQL" },
      { id: "mysql", name: "MySQL" },
      { id: "mongodb", name: "MongoDB" },
    ],
  },
  {
    id: "tools",
    label: {
      en: "Tools",
      id: "Perangkat Kerja",
    },
    description: {
      en: "Version control, containerized local environments, and API testing workflow.",
      id: "Kontrol versi, lingkungan lokal berbasis kontainer, dan pengujian API.",
    },
    items: [
      { id: "git", name: "Git" },
      { id: "github", name: "GitHub" },
      { id: "docker", name: "Docker" },
      { id: "postman", name: "Postman" },
    ],
  },
  {
    id: "ai-automation",
    label: {
      en: "AI & Automation",
      id: "AI & Otomasi",
    },
    description: {
      en: "Integrating language models and automated workflows into practical software.",
      id: "Integrasi model bahasa dan alur kerja otomatis ke dalam perangkat lunak nyata.",
    },
    items: [
      { id: "gemini-api", name: "Gemini API" },
      { id: "ai-integration", name: "AI Integration" },
      { id: "n8n", name: "n8n" },
    ],
  },
];
