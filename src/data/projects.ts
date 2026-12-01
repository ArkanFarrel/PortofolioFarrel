import type { Project } from "@/types/content";

export const projects: Project[] = [
  {
    slug: "flowerp-ai",
    name: "FlowERP-AI",
    year: "2026",
    role: {
      en: "Full-Stack & AI Developer",
      id: "Pengembang Full-Stack & AI",
    },
    featured: true,
    summary: {
      en: "Full-stack enterprise resource planning suite uniting multi-warehouse inventory, POS, sales, CRM, procurement, finance, and Google Gemini AI insights.",
      id: "Sistem enterprise resource planning full-stack yang menyatukan inventaris multi-gudang, kasir POS, penjualan, CRM, pengadaan, keuangan, dan analitik Google Gemini AI.",
    },
    overview: {
      en: "FlowERP-AI is a modular full-stack ERP web application built with Next.js 16 (App Router), Express.js 5 REST API, Prisma ORM over PostgreSQL/SQLite, and Google Gemini AI. It consolidates nine operational modules across a single workspace, spanning real-time KPI dashboards, stock movement tracking, quick POS checkout, sales invoicing, customer CRM, supplier procurement, expense tracking, role-based access control, and predictive AI replenishment insights.",
      id: "FlowERP-AI adalah aplikasi web ERP full-stack modular yang dibangun dengan Next.js 16 (App Router), REST API Express.js 5, Prisma ORM pada PostgreSQL/SQLite, dan Google Gemini AI. Sistem ini menyatukan sembilan modul operasional dalam satu ruang kerja, mencakup dashboard KPI real-time, pelacakan mutasi stok, kasir POS cepat, faktur penjualan, CRM pelanggan, pengadaan supplier, pencatatan biaya, kontrol akses berbasis peran, serta analitik restock prediktif berbasis AI.",
    },
    objectives: {
      en: [
        "Unify nine core ERP workflows—inventory, POS, sales, CRM, purchasing, finance, reporting, RBAC, and AI analytics—into one modular web interface.",
        "Support both Next.js Server Actions and a standalone Express.js 5 REST API documented with Swagger/OpenAPI 3.0.",
        "Provide structured AI assistance for revenue Q&A, 30-day sales velocity burn-rate forecasting, dead-stock detection, and five-pillar business health scoring.",
      ],
      id: [
        "Menyatukan sembilan alur kerja ERP utama—inventaris, POS, penjualan, CRM, pengadaan, keuangan, laporan, RBAC, dan analitik AI—dalam satu antarmuka web modular.",
        "Mendukung Next.js Server Actions sekaligus layanan REST API Express.js 5 mandiri yang terdokumentasi dengan Swagger/OpenAPI 3.0.",
        "Menyediakan bantuan AI terstruktur untuk tanya-jawab omzet, prediksi burn-rate stok 30 hari, deteksi dead stock, dan penilaian kesehatan bisnis lima pilar.",
      ],
    },
    problem: {
      en: "Growing businesses often track inventory, point-of-sale transactions, invoices, supplier purchase orders, customer credit limits, and operational expenses across disconnected spreadsheets or tools, leading to stock discrepancies, delayed restocking, and limited visibility into real-time profitability.",
      id: "Bisnis yang berkembang sering mencatat stok, transaksi kasir POS, faktur penjualan, pesanan pembelian ke supplier, batas kredit pelanggan, dan biaya operasional di spreadsheet atau aplikasi terpisah sehingga memicu selisih stok, keterlambatan restock, dan minimnya visibilitas profitabilitas secara real-time.",
    },
    solution: {
      en: "Designed a multi-tenant ERP suite backed by a 14-model relational Prisma schema, a Next.js 16 and Tailwind CSS v4 frontend with multi-currency Recharts dashboards, a standalone Express.js 5 API hardened with JWT, Zod validation, Helmet, and rate limiting, and a Google Gemini AI insights module for operational Q&A and automated replenishment recommendations.",
      id: "Merancang sistem ERP multi-tenant dengan 14 model relasional Prisma, frontend Next.js 16 dan Tailwind CSS v4 dengan dashboard Recharts multi-mata uang, REST API Express.js 5 mandiri yang diamankan JWT, validasi Zod, Helmet, dan rate limiting, serta modul analitik Google Gemini AI untuk tanya-jawab operasional dan rekomendasi restock otomatis.",
    },
    features: {
      en: [
        {
          title: "Executive Dashboard & Multi-Currency KPIs",
          description:
            "Real-time revenue, order volume, active products, and customer metrics with Recharts trend visualizations, IDR/USD/EUR/SGD switching, critical stock alerts, and dark/light mode.",
        },
        {
          title: "Multi-Warehouse Inventory & Audit Engine",
          description:
            "Automatic SKU and barcode catalog management, rack locations across warehouses, full stock movement history (STOCK_IN, STOCK_OUT, ADJUSTMENT, TRANSFER), CSV/Excel import-export, and user audit trails.",
        },
        {
          title: "Quick POS, Sales Orders & Invoicing",
          description:
            "Fast barcode and catalog cashier supporting Cash, Bank Transfer, QRIS, and Card payments with thermal receipt printing, full sales order lifecycle tracking, PDF invoices, and Excel export.",
        },
        {
          title: "CRM & Supplier Procurement",
          description:
            "Customer profiles with Lifetime Value, credit limits, outstanding balances, health scores, and VIP segmentation alongside vendor management and auto-numbered purchase order workflows.",
        },
        {
          title: "Finance, Expenses & 6-Role RBAC",
          description:
            "Operational expense categorization with Revenue vs COGS vs Expenses P&L tracking, protected by bcrypt password hashing, JWT/session authentication, and six organizational roles (OWNER to STAFF).",
        },
        {
          title: "FlowERP AI Insights (Google Gemini)",
          description:
            "Interactive business assistant for revenue and profitability queries, 30-day Sales Velocity Replenishment Advisor, automated dead-stock alerts, and a five-pillar Business Health Breakdown.",
        },
      ],
      id: [
        {
          title: "Executive Dashboard & KPI Multi-Mata Uang",
          description:
            "Metrik omzet, volume pesanan, produk aktif, dan pelanggan secara real-time dengan grafik Recharts, konversi mata uang IDR/USD/EUR/SGD, peringatan stok kritis, dan mode terang/gelap.",
        },
        {
          title: "Inventaris Multi-Gudang & Mesin Audit Stok",
          description:
            "Katalog produk dengan SKU otomatis dan barcode, lokasi rak lintas gudang, riwayat mutasi stok lengkap (STOCK_IN, STOCK_OUT, ADJUSTMENT, TRANSFER), impor/ekspor CSV/Excel, serta jejak audit pengguna.",
        },
        {
          title: "Kasir POS Cepat, Sales Orders & Faktur",
          description:
            "Antarmuka kasir berbasis barcode dan katalog dengan pembayaran Tunai, Transfer Bank, QRIS, dan Kartu beserta cetak struk termal, pelacakan siklus pesanan penjualan, faktur PDF, dan ekspor Excel.",
        },
        {
          title: "CRM Pelanggan & Pengadaan Supplier",
          description:
            "Profil pelanggan dengan pemantauan Lifetime Value, limit kredit, sisa hutang, skor kesehatan, dan segmentasi VIP serta manajemen pemasok dan pesanan pembelian (PO) bernomor otomatis.",
        },
        {
          title: "Keuangan, Beban & Kontrol Akses RBAC 6 Peran",
          description:
            "Pencatatan biaya operasional dan ringkasan laba rugi (Revenue vs COGS vs Expenses) yang diamankan dengan hashing bcrypt, autentikasi JWT/sesi, serta enam peran organisasi dari OWNER hingga STAFF.",
        },
        {
          title: "FlowERP AI Insights (Google Gemini)",
          description:
            "Asisten bisnis interaktif untuk tanya-jawab omzet dan profitabilitas, Replenishment Advisor berbasis kecepatan penjualan 30 hari, deteksi dead stock otomatis, dan skor kesehatan bisnis lima pilar.",
        },
      ],
    },
    stack: [
      "TypeScript",
      "Next.js",
      "React",
      "Tailwind CSS",
      "Express.js",
      "Prisma",
      "PostgreSQL",
      "Gemini API",
    ],
    architecture: {
      summary: {
        en: "Decoupled dual-layer architecture pairing a Next.js 16 App Router frontend (Tailwind CSS v4, Zustand, TanStack React Query, Server Actions) with a standalone Express.js 5 TypeScript REST API organized into 13 domain modules with Zod validation, JWT auth, Helmet, rate limiting, and Swagger UI (/api-docs), backed by Prisma ORM (PostgreSQL/SQLite) and Google Gemini AI.",
        id: "Arsitektur modular dua lapis yang memadukan frontend Next.js 16 App Router (Tailwind CSS v4, Zustand, TanStack React Query, Server Actions) dengan REST API Express.js 5 TypeScript mandiri dalam 13 modul domain lengkap dengan validasi Zod, autentikasi JWT, Helmet, rate limiting, dan Swagger UI (/api-docs), ditopang Prisma ORM (PostgreSQL/SQLite) serta Google Gemini AI.",
      },
      nodes: [
        { id: "ui", label: "Next.js 16 UI", sublabel: "App Router & POS", x: 90, y: 120 },
        { id: "api", label: "Express.js 5 API", sublabel: "13 REST Modules", x: 320, y: 120 },
        { id: "db", label: "Prisma + Postgres", sublabel: "14 ERP Models", x: 560, y: 70 },
        { id: "ai", label: "Google Gemini AI", sublabel: "Insights & Restock", x: 560, y: 175 },
      ],
      edges: [
        { from: "ui", to: "api", label: "REST / JWT" },
        { from: "api", to: "db", label: "Prisma ORM" },
        { from: "api", to: "ai", label: "AI Analytics" },
      ],
    },
    process: {
      en: [
        {
          title: "Multi-Tenant Domain & Schema Design",
          description:
            "Modeled 14 interconnected relational entities in Prisma covering companies, six-role RBAC users, products, multi-warehouse stock movements, sales, purchases, invoices, customers, suppliers, and expenses.",
        },
        {
          title: "Modular Express.js 5 REST API & Security",
          description:
            "Structured 13 controller-service-route backend modules with Zod request validation, JWT access/refresh tokens, Helmet, CORS, express-rate-limit, Winston/Morgan logging, and OpenAPI Swagger documentation.",
        },
        {
          title: "Next.js 16 ERP Workspace & Quick POS",
          description:
            "Built responsive operational views with Tailwind CSS v4, Shadcn UI, Zustand, TanStack React Query, and Recharts, including multi-currency KPIs, CSV/Excel exports, and browser thermal receipt printing.",
        },
        {
          title: "Gemini AI Analytics & Replenishment Layer",
          description:
            "Integrated Google Gemini AI endpoints to answer natural-language business questions, compute 30-day stock velocity burn rates, flag dead stock, and score five core business health pillars.",
        },
      ],
      id: [
        {
          title: "Pemodelan Domain & Skema Multi-Tenant",
          description:
            "Merancang 14 entitas relasional saling terhubung di Prisma mencakup perusahaan, pengguna RBAC enam peran, produk, mutasi stok multi-gudang, penjualan, pembelian, faktur, pelanggan, supplier, dan biaya.",
        },
        {
          title: "REST API Express.js 5 Modular & Keamanan",
          description:
            "Menyusun 13 modul backend berpola controller-service-route dengan validasi Zod, token JWT access/refresh, Helmet, CORS, express-rate-limit, logging Winston/Morgan, serta dokumentasi Swagger OpenAPI.",
        },
        {
          title: "Antarmuka ERP Next.js 16 & Kasir POS",
          description:
            "Membangun halaman operasional responsif dengan Tailwind CSS v4, Shadcn UI, Zustand, TanStack React Query, dan Recharts, lengkap dengan KPI multi-mata uang, ekspor CSV/Excel, dan cetak struk termal.",
        },
        {
          title: "Lapisan Analitik & Restock Gemini AI",
          description:
            "Mengintegrasikan endpoint Google Gemini AI untuk menjawab pertanyaan bisnis secara interaktif, menghitung burn-rate kecepatan penjualan 30 hari, mendeteksi dead stock, dan menilai lima pilar kesehatan bisnis.",
        },
      ],
    },
    challenges: {
      en: [
        {
          challenge:
            "Maintaining consistent inventory and financial records across POS sales, purchase orders, manual adjustments, and warehouse transfers.",
          solution:
            "Centralized every stock change through a typed StockMovement audit trail linked to products, warehouses, and users within a normalized multi-tenant Prisma schema.",
        },
        {
          challenge:
            "Keeping business logic maintainable and secure while supporting both Next.js Server Actions and a standalone REST API service.",
          solution:
            "Organized the Express.js 5 backend into 13 isolated domain modules guarded by Zod DTO schemas, JWT RBAC middleware, rate limiting, and interactive Swagger docs at /api-docs.",
        },
      ],
      id: [
        {
          challenge:
            "Menjaga konsistensi data stok dan keuangan lintas transaksi POS, pesanan pembelian, penyesuaian manual, dan transfer antar gudang.",
          solution:
            "Memusatkan setiap perubahan stok melalui jejak audit StockMovement terstruktur yang terhubung ke produk, gudang, dan pengguna dalam skema Prisma multi-tenant yang ternormalisasi.",
        },
        {
          challenge:
            "Menjaga logika bisnis tetap rapi dan aman ketika mendukung Next.js Server Actions sekaligus layanan REST API mandiri.",
          solution:
            "Memisahkan backend Express.js 5 ke dalam 13 modul domain terisolasi yang dilindungi validasi DTO Zod, middleware RBAC JWT, rate limiting, dan dokumentasi Swagger interaktif di /api-docs.",
        },
      ],
    },
    lessons: {
      en: [
        "Clear relational boundaries and audit logs are essential before layering AI analytics onto operational ERP data.",
        "Separating domain modules with strict Zod validation and OpenAPI documentation makes full-stack ERP features easier to test, extend, and deploy across Vercel and Node.js servers.",
      ],
      id: [
        "Batas relasi basis data dan jejak audit yang jelas sangat penting sebelum menambahkan lapisan analitik AI di atas data operasional ERP.",
        "Memisahkan modul domain dengan validasi Zod yang ketat dan dokumentasi OpenAPI memudahkan pengujian, pengembangan fitur, dan deployment lintas Vercel maupun server Node.js.",
      ],
    },
    cover: null,
    screenshots: [],
    links: {
      github: "https://github.com/ArkanFarrel/FlowERP-AI",
    },
    placeholder: false,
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
