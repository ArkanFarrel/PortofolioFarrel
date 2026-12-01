import type { JourneyEntry, JourneyKind } from "@/types/content";

export const journeyEntries: JourneyEntry[] = [
  {
    id: "edu-binus",
    kind: "education",
    title: {
      en: "Bachelor's Degree in Information Systems",
      id: "Sarjana Sistem Informasi",
    },
    organization: "BINUS University",
    period: "2025 – 2029",
    description: {
      en: "Pursuing an undergraduate degree in Information Systems with a focus on systems analysis, UI/UX design, project management, and modern software development.",
      id: "Menempuh pendidikan sarjana Sistem Informasi dengan fokus pada analisis sistem informasi, desain UI/UX, manajemen proyek, dan pengembangan perangkat lunak modern.",
    },
  },
  {
    id: "edu-smk-letris",
    kind: "education",
    title: {
      en: "Computer Programming",
      id: "Pemrograman Komputer",
    },
    organization: "SMK Letris Indonesia 2",
    period: "2022 – 2025",
    description: {
      en: "Completed vocational studies in Computer Programming, participated in the Student Council (OSIS, 2023–2025), and built a full-stack Property Management web application using React.js, Tailwind CSS, Node.js, and MySQL.",
      id: "Menyelesaikan pendidikan kejuruan bidang Pemrograman Komputer, aktif di OSIS (2023–2025), serta membangun proyek aplikasi web full-stack Property Management menggunakan React.js, Tailwind CSS, Node.js, dan MySQL.",
    },
  },
  {
    id: "edu-freecodecamp",
    kind: "education",
    title: {
      en: "Web Development & Web Design",
      id: "Web Development & Web Design",
    },
    organization: "freeCodeCamp",
    period: "Mar 2024 – Aug 2024",
    description: {
      en: "Completed hands-on web development and web design coursework strengthening responsive layouts and front-end fundamentals.",
      id: "Menyelesaikan pembelajaran praktik Web Development dan Web Design untuk memperkuat tata letak responsif dan fondasi front-end.",
    },
  },
  {
    id: "edu-dicoding",
    kind: "education",
    title: {
      en: "Node.js & SQL Development (Grade: A)",
      id: "Pengembangan Node.js & SQL (Nilai: A)",
    },
    organization: "Dicoding Academy",
    period: "Sep 2023 – Jan 2024",
    description: {
      en: "Completed academy training with Grade A, focusing on Node.js and Microsoft SQL Server.",
      id: "Menyelesaikan pelatihan akademik dengan nilai A dengan fokus pada Node.js dan Microsoft SQL Server.",
    },
  },
  {
    id: "exp-osis-smk-letris",
    kind: "experience",
    title: {
      en: "Student Council (OSIS)",
      id: "Organisasi Siswa Intra Sekolah (OSIS)",
    },
    organization: "SMK Letris Indonesia 2",
    period: "2023 – 2025",
    description: {
      en: "Contributed to student council initiatives and school programs, developing teamwork and organizational skills.",
      id: "Berkontribusi dalam program kerja dan kegiatan organisasi siswa di SMK Letris Indonesia 2, mengasah kerja tim dan keterampilan organisasi.",
    },
  },
  {
    id: "exp-digital-hasanah",
    kind: "experience",
    title: {
      en: "Frontend Developer (Internship)",
      id: "Frontend Developer (Magang)",
    },
    organization: "PT Digital Hasanah Indonesia · Cilandak, Jakarta (On-site)",
    period: "Jan 2024 – Apr 2024",
    description: {
      en: "Completed a 4-month on-site frontend development internship focused on Front-End Development and React.js.",
      id: "Menjalani magang on-site selama 4 bulan sebagai Frontend Developer dengan fokus pada Front-End Development dan React.js.",
    },
  },
  {
    id: "milestone-fullstack",
    kind: "milestone",
    title: {
      en: "Full-Stack Web Engineering",
      id: "Pengembangan Web Full-Stack",
    },
    organization: null,
    period: null,
    description: {
      en: "Building end-to-end web applications across React, Next.js, Node.js, Laravel, and relational databases with an emphasis on clean structure.",
      id: "Membangun aplikasi web menyeluruh menggunakan React, Next.js, Node.js, Laravel, dan basis data relasional dengan fokus pada struktur yang rapi.",
    },
  },
  {
    id: "milestone-enterprise-ai",
    kind: "milestone",
    title: {
      en: "Enterprise Systems & AI Integration",
      id: "Sistem Enterprise & Integrasi AI",
    },
    organization: null,
    period: null,
    description: {
      en: "Exploring practical enterprise workflows, automated pipelines with n8n, and structured model integrations powered by Gemini API.",
      id: "Mengeksplorasi alur kerja sistem enterprise, otomasi proses dengan n8n, dan integrasi model terstruktur menggunakan Gemini API.",
    },
  },
  {
    id: "cert-sap-automation",
    kind: "certification",
    title: {
      en: "Automation as a Company-Wide Strategy",
      id: "Automation as a Company-Wide Strategy",
    },
    organization: "SAP",
    period: "Apr 2024 – Jun 2024",
    description: {
      en: "Completed openSAP certification on company-wide automation strategy (Credential ID: openSAP).",
      id: "Menyelesaikan sertifikasi openSAP mengenai strategi otomasi skala perusahaan (ID Kredensial: openSAP).",
    },
    url: "https://open.sap.com/verify/xizis-mohik-zolan-bamil-nufis",
  },
  {
    id: "cert-fcc-legacy-js",
    kind: "certification",
    title: {
      en: "Legacy JavaScript Algorithms and Data Structures",
      id: "Legacy JavaScript Algorithms and Data Structures",
    },
    organization: "freeCodeCamp",
    period: "Jun 2024",
    description: {
      en: "JavaScript certification covering algorithms and data structures (Credential ID: arkan_farrel-ljaads).",
      id: "Sertifikasi JavaScript yang mencakup algoritma dan struktur data (ID Kredensial: arkan_farrel-ljaads).",
    },
    url: "https://freecodecamp.org/certification/Arkan_Farrel/javascript-algorithms-and-data-structures",
  },
  {
    id: "cert-fcc-js-beta",
    kind: "certification",
    title: {
      en: "JavaScript Algorithms and Data Structures (Beta)",
      id: "JavaScript Algorithms and Data Structures (Beta)",
    },
    organization: "freeCodeCamp",
    period: "May 2024",
    description: {
      en: "Project-based JavaScript algorithms and data structures certification (Credential ID: arkan_farrel-jaads).",
      id: "Sertifikasi algoritma dan struktur data JavaScript berbasis proyek (ID Kredensial: arkan_farrel-jaads).",
    },
    url: "https://freecodecamp.org/certification/Arkan_Farrel/javascript-algorithms-and-data-structures-v8",
  },
  {
    id: "cert-fcc-rwd",
    kind: "certification",
    title: {
      en: "Responsive Web Design",
      id: "Responsive Web Design",
    },
    organization: "freeCodeCamp",
    period: "May 2024",
    description: {
      en: "Certification in HTML and Cascading Style Sheets (CSS) for responsive web layouts (Credential ID: arkan_farrel-rwd).",
      id: "Sertifikasi HTML dan Cascading Style Sheets (CSS) untuk tata letak web responsif (ID Kredensial: arkan_farrel-rwd).",
    },
    url: "https://freecodecamp.org/certification/Arkan_Farrel/responsive-web-design",
  },
  {
    id: "cert-semrush-local-seo",
    kind: "certification",
    title: {
      en: "Local SEO Course with Greg Gifford",
      id: "Local SEO Course with Greg Gifford",
    },
    organization: "Semrush",
    period: "May 2024 – May 2025",
    description: {
      en: "Completed Semrush Academy certification covering local search engine optimization.",
      id: "Menyelesaikan sertifikasi Semrush Academy mengenai optimasi mesin pencari lokal.",
    },
    url: "https://static.semrush.com/academy/certificates/b20f6b3b72/nur-arkan-naka-farrel_1.pdf",
  },
  {
    id: "cert-semrush-seo-fundamentals",
    kind: "certification",
    title: {
      en: "SEO Fundamentals Course with Greg Gifford",
      id: "SEO Fundamentals Course with Greg Gifford",
    },
    organization: "Semrush",
    period: "May 2024 – May 2025",
    description: {
      en: "Completed Semrush Academy certification focused on Search Engine Optimization (SEO) fundamentals.",
      id: "Menyelesaikan sertifikasi Semrush Academy yang berfokus pada dasar-dasar Search Engine Optimization (SEO).",
    },
    url: "https://static.semrush.com/academy/certificates/ac8551c140/nur-arkan-naka-farrel_1.pdf",
  },
  {
    id: "cert-google-gaiq",
    kind: "certification",
    title: {
      en: "Google Analytics Individual Qualification",
      id: "Google Analytics Individual Qualification",
    },
    organization: "Google Digital Academy (Skillshop)",
    period: "May 2024 – May 2025",
    description: {
      en: "Skillshop qualification focused on web analytics and analytical skills.",
      id: "Kualifikasi Skillshop yang berfokus pada analitik web dan keterampilan analitis.",
    },
    url: "https://skillshop.exceedlms.com/student/award/hyroYSg3M4XNV3dKegfnduq5",
  },
  {
    id: "cert-sap-ai-ethics",
    kind: "certification",
    title: {
      en: "AI Ethics at SAP (Edition Q1/2024)",
      id: "AI Ethics at SAP (Edition Q1/2024)",
    },
    organization: "SAP",
    period: "May 2024 – May 2027",
    description: {
      en: "Completed openSAP certification on Artificial Intelligence (AI) ethics (Credential ID: openSAP).",
      id: "Menyelesaikan sertifikasi openSAP mengenai etika Artificial Intelligence (AI) (ID Kredensial: openSAP).",
    },
    url: "https://open.sap.com/verify/xihon-masus-fyfas-bazez-ragef",
  },
  {
    id: "cert-google-advanced-analytics",
    kind: "certification",
    title: {
      en: "Advanced Google Analytics",
      id: "Advanced Google Analytics",
    },
    organization: "Google Analytics by Liontech",
    period: "May 2024 – May 2027",
    description: {
      en: "Completed advanced analytics certification emphasizing analytical skills.",
      id: "Menyelesaikan sertifikasi analitik tingkat lanjut dengan penekanan pada keterampilan analitis.",
    },
    url: "https://analytics.google.com/analytics/academy/certificate/QG_r-6CrSvWmxw7fpxy_8g",
  },
  {
    id: "cert-google-ai-performance",
    kind: "certification",
    title: {
      en: "AI-Powered Performance",
      id: "AI-Powered Performance",
    },
    organization: "Google Digital Academy (Skillshop)",
    period: "May 2024 – May 2025",
    description: {
      en: "Skillshop certification focused on Artificial Intelligence (AI) performance strategies (Credential ID: 103125668).",
      id: "Sertifikasi Skillshop yang berfokus pada strategi performa berbasis Artificial Intelligence (AI) (ID Kredensial: 103125668).",
    },
    url: "https://skillshop.credential.net/5f9c8520-1155-4369-a3f9-a8aabd62c73e",
  },
  {
    id: "cert-google-analytics",
    kind: "certification",
    title: {
      en: "Google Analytics Certification",
      id: "Google Analytics Certification",
    },
    organization: "Google Analytics by Liontech",
    period: "May 2024 – May 2025",
    description: {
      en: "Completed Google Analytics certification highlighting analytical skills.",
      id: "Menyelesaikan sertifikasi Google Analytics yang menekankan keterampilan analitis.",
    },
    url: "https://skillshop.credential.net/07104d2a-defd-4a63-8182-08b47c362dfe",
  },
  {
    id: "cert-digital-hasanah-pkl",
    kind: "certification",
    title: {
      en: "Industrial Internship (Praktek Kerja Lapangan)",
      id: "Praktek Kerja Lapangan",
    },
    organization: "PT Digital Hasanah Indonesia",
    period: "Jan 2024 – Jan 2027",
    description: {
      en: "Internship completion certificate covering Software Engineering, Front-End Development, React.js, and JavaScript.",
      id: "Sertifikat penyelesaian magang yang mencakup Software Engineering, Front-End Development, React.js, dan JavaScript.",
    },
    url: "https://drive.google.com/file/d/1wTzMuBmLlqfJLyApabFF_kTnJKozmxNA/view?usp=drivesdk",
  },
  {
    id: "cert-sap-generative-ai",
    kind: "certification",
    title: {
      en: "Generative AI at SAP",
      id: "Generative AI at SAP",
    },
    organization: "SAP",
    period: "Apr 2024 – Apr 2027",
    description: {
      en: "Completed openSAP certification on Generative Artificial Intelligence (AI) (Credential ID: openSAP).",
      id: "Menyelesaikan sertifikasi openSAP mengenai Generative Artificial Intelligence (AI) (ID Kredensial: openSAP).",
    },
    url: "https://open.sap.com/verify/xuces-finyv-rufip-suhut-tenyt",
  },
  // Achievements can be added here once confirmed by the owner.
  // Empty categories stay hidden automatically.
];

export function getJourneyByKind(kind: JourneyKind): JourneyEntry[] {
  return journeyEntries.filter((entry) => entry.kind === kind);
}
