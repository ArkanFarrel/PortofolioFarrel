import type { Project } from "@/types/content";

export const projects: Project[] = [
  {
    slug: "flowerp-ai",
    name: "FlowERP-AI",
    year: null,
    role: {
      en: "Full-Stack & AI Developer",
      id: "Pengembang Full-Stack & AI",
    },
    featured: true,
    summary: {
      en: "AI-assisted enterprise resource planning concept uniting operational modules with automated decision workflows.",
      id: "Konsep sistem enterprise resource planning berbantuan AI yang menyatukan modul operasional dengan alur kerja otomatis.",
    },
    overview: {
      en: "Detailed project overview pending owner confirmation.",
      id: "Ringkasan lengkap proyek menunggu konfirmasi pemilik.",
    },
    objectives: {
      en: [
        "Streamline multi-module business operations in a single web interface.",
        "Integrate structured AI assistance for summaries and operational queries.",
      ],
      id: [
        "Menyederhanakan operasional bisnis lintas modul dalam satu antarmuka web.",
        "Mengintegrasikan bantuan AI terstruktur untuk ringkasan dan kueri operasional.",
      ],
    },
    problem: {
      en: "Problem statement pending owner input.",
      id: "Rumusan masalah lengkap menunggu masukan pemilik.",
    },
    solution: {
      en: "Proposed solution details pending owner input.",
      id: "Detail solusi yang dirancang menunggu masukan pemilik.",
    },
    features: {
      en: [],
      id: [],
    },
    stack: ["TypeScript", "Next.js", "Node.js", "PostgreSQL", "Gemini API", "n8n"],
    architecture: {
      summary: {
        en: "Conceptual modular flow uniting Next.js frontend modules, Node.js API services, PostgreSQL persistence, and Gemini API + n8n automation. Exact production architecture awaits owner confirmation.",
        id: "Alur modular konseptual yang menghubungkan modul frontend Next.js, layanan API Node.js, basis data PostgreSQL, serta otomasi Gemini API dan n8n. Arsitektur produksi akhir menunggu konfirmasi pemilik.",
      },
      nodes: [
        { id: "ui", label: "Next.js UI", sublabel: "ERP Modules", x: 90, y: 120 },
        { id: "api", label: "Node.js API", sublabel: "Domain Services", x: 320, y: 120 },
        { id: "db", label: "PostgreSQL", sublabel: "Operational Data", x: 560, y: 70 },
        { id: "ai", label: "Gemini + n8n", sublabel: "AI Workflows", x: 560, y: 175 },
      ],
      edges: [
        { from: "ui", to: "api", label: "REST / JSON" },
        { from: "api", to: "db", label: "SQL" },
        { from: "api", to: "ai", label: "Automation" },
      ],
    },
    process: {
      en: [],
      id: [],
    },
    challenges: {
      en: [],
      id: [],
    },
    lessons: {
      en: [],
      id: [],
    },
    cover: null,
    screenshots: [],
    links: {},
    placeholder: true,
  },
  {
    slug: "nexus-ai-labs",
    name: "NEXUS AI LABS",
    year: null,
    role: {
      en: "Full-Stack Developer",
      id: "Pengembang Full-Stack",
    },
    featured: true,
    summary: {
      en: "Web platform and workspace for experimenting with AI-powered tools and model integrations.",
      id: "Platform web dan ruang kerja untuk menguji perangkat berbasis AI serta integrasi model.",
    },
    overview: {
      en: "Detailed project overview pending owner confirmation.",
      id: "Ringkasan lengkap proyek menunggu konfirmasi pemilik.",
    },
    objectives: {
      en: [
        "Provide a structured interface for testing AI prompts and integrations.",
        "Organize modular experiments with predictable server-side API boundaries.",
      ],
      id: [
        "Menyediakan antarmuka terstruktur untuk menguji prompt dan integrasi AI.",
        "Mengelola eksperimen modular dengan batas API sisi server yang terprediksi.",
      ],
    },
    problem: {
      en: "Problem statement pending owner input.",
      id: "Rumusan masalah lengkap menunggu masukan pemilik.",
    },
    solution: {
      en: "Proposed solution details pending owner input.",
      id: "Detail solusi yang dirancang menunggu masukan pemilik.",
    },
    features: {
      en: [],
      id: [],
    },
    stack: ["TypeScript", "React", "Next.js", "Python", "Gemini API"],
    architecture: {
      summary: {
        en: "Conceptual architecture connecting a Next.js workspace, Python inference services, and Gemini API orchestration. Exact production architecture awaits owner confirmation.",
        id: "Arsitektur konseptual yang menghubungkan ruang kerja Next.js, layanan inferensi Python, dan orkestrasi Gemini API. Arsitektur produksi akhir menunggu konfirmasi pemilik.",
      },
      nodes: [
        { id: "web", label: "Next.js App", sublabel: "Lab Workspace", x: 90, y: 120 },
        { id: "py", label: "Python API", sublabel: "Model Orchestrator", x: 320, y: 120 },
        { id: "gemini", label: "Gemini API", sublabel: "Structured Output", x: 560, y: 120 },
      ],
      edges: [
        { from: "web", to: "py", label: "HTTPS / JSON" },
        { from: "py", to: "gemini", label: "SDK Call" },
      ],
    },
    process: {
      en: [],
      id: [],
    },
    challenges: {
      en: [],
      id: [],
    },
    lessons: {
      en: [],
      id: [],
    },
    cover: null,
    screenshots: [],
    links: {},
    placeholder: true,
  },
  {
    slug: "binus-student-marketplace",
    name: "BINUS Student Marketplace",
    year: null,
    role: {
      en: "Full-Stack Web Developer",
      id: "Pengembang Web Full-Stack",
    },
    featured: true,
    summary: {
      en: "Campus marketplace web application designed for university students to list and discover items safely.",
      id: "Aplikasi web marketplace kampus bagi mahasiswa untuk menawarkan dan mencari barang secara terstruktur.",
    },
    overview: {
      en: "Detailed project overview pending owner confirmation.",
      id: "Ringkasan lengkap proyek menunggu konfirmasi pemilik.",
    },
    objectives: {
      en: [
        "Enable structured student-to-student listings with clear categories.",
        "Maintain responsive browsing across mobile and desktop devices.",
      ],
      id: [
        "Memfasilitasi penawaran antar mahasiswa dengan kategori yang jelas.",
        "Menjaga pengalaman penelusuran responsif di perangkat seluler dan desktop.",
      ],
    },
    problem: {
      en: "Problem statement pending owner input.",
      id: "Rumusan masalah lengkap menunggu masukan pemilik.",
    },
    solution: {
      en: "Proposed solution details pending owner input.",
      id: "Detail solusi yang dirancang menunggu masukan pemilik.",
    },
    features: {
      en: [],
      id: [],
    },
    stack: ["React", "Tailwind CSS", "Node.js", "Express.js", "MySQL"],
    architecture: {
      summary: {
        en: "Conceptual three-tier setup with a React + Tailwind CSS storefront, Express.js REST API, and MySQL relational store. Exact production architecture awaits owner confirmation.",
        id: "Struktur konseptual tiga lapis dengan antarmuka React dan Tailwind CSS, REST API Express.js, serta basis data relasional MySQL. Arsitektur produksi akhir menunggu konfirmasi pemilik.",
      },
      nodes: [
        { id: "react", label: "React UI", sublabel: "Catalog & Listings", x: 90, y: 120 },
        { id: "express", label: "Express.js", sublabel: "REST API", x: 320, y: 120 },
        { id: "mysql", label: "MySQL", sublabel: "Listings & Users", x: 560, y: 120 },
      ],
      edges: [
        { from: "react", to: "express", label: "REST API" },
        { from: "express", to: "mysql", label: "Queries" },
      ],
    },
    process: {
      en: [],
      id: [],
    },
    challenges: {
      en: [],
      id: [],
    },
    lessons: {
      en: [],
      id: [],
    },
    cover: null,
    screenshots: [],
    links: {},
    placeholder: true,
  },
  {
    slug: "booking-lapangan-olahraga",
    name: "Booking Lapangan Olahraga",
    year: null,
    role: {
      en: "Full-Stack Web Developer",
      id: "Pengembang Web Full-Stack",
    },
    featured: true,
    summary: {
      en: "Sports venue reservation web system for checking court availability and managing booking schedules.",
      id: "Sistem web reservasi lapangan olahraga untuk memeriksa ketersediaan jadwal dan mengelola pemesanan.",
    },
    overview: {
      en: "Detailed project overview pending owner confirmation.",
      id: "Ringkasan lengkap proyek menunggu konfirmasi pemilik.",
    },
    objectives: {
      en: [
        "Prevent overlapping court reservations through clear time-slot checks.",
        "Simplify schedule administration for venue operators and players.",
      ],
      id: [
        "Mencegah bentrok pemesanan lapangan lewat pemeriksaan slot waktu yang jelas.",
        "Memudahkan pengelolaan jadwal bagi pengelola lapangan dan penyewa.",
      ],
    },
    problem: {
      en: "Problem statement pending owner input.",
      id: "Rumusan masalah lengkap menunggu masukan pemilik.",
    },
    solution: {
      en: "Proposed solution details pending owner input.",
      id: "Detail solusi yang dirancang menunggu masukan pemilik.",
    },
    features: {
      en: [],
      id: [],
    },
    stack: ["PHP", "Laravel", "MySQL", "Tailwind CSS"],
    architecture: {
      summary: {
        en: "Conceptual MVC architecture built with Laravel controllers, reservation availability validation, and MySQL schedule tables. Exact production architecture awaits owner confirmation.",
        id: "Arsitektur MVC konseptual menggunakan controller Laravel, validasi ketersediaan jadwal reservasi, dan tabel jadwal MySQL. Arsitektur produksi akhir menunggu konfirmasi pemilik.",
      },
      nodes: [
        { id: "client", label: "Web Client", sublabel: "Tailwind Views", x: 90, y: 120 },
        { id: "laravel", label: "Laravel App", sublabel: "Booking Engine", x: 320, y: 120 },
        { id: "mysql", label: "MySQL", sublabel: "Courts & Slots", x: 560, y: 120 },
      ],
      edges: [
        { from: "client", to: "laravel", label: "HTTP Forms" },
        { from: "laravel", to: "mysql", label: "Eloquent ORM" },
      ],
    },
    process: {
      en: [],
      id: [],
    },
    challenges: {
      en: [],
      id: [],
    },
    lessons: {
      en: [],
      id: [],
    },
    cover: null,
    screenshots: [],
    links: {},
    placeholder: true,
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featured);
}

export function getAdjacentProjects(slug: string): {
  previous: Project;
  next: Project;
} | null {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1 || projects.length === 0) {
    return null;
  }

  const previousIndex = (index - 1 + projects.length) % projects.length;
  const nextIndex = (index + 1) % projects.length;

  return {
    previous: projects[previousIndex],
    next: projects[nextIndex],
  };
}
