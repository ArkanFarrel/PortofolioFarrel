import type { Localized, Profile } from "@/types/content";

export const profile: Profile = {
  name: "Nur Arkan Naka Farrel",
  brand: "FARREL.DEV",
  role: {
    en: "Software Developer",
    id: "Pengembang Perangkat Lunak",
  },
  headline: "SOFTWARE DEVELOPER",
  intro: {
    en: "Building modern web applications, intelligent software solutions, and meaningful digital experiences.",
    id: "Membangun aplikasi web modern, solusi perangkat lunak cerdas, dan pengalaman digital yang bermakna.",
  },
  location: null,
  availability: {
    status: "available",
    label: {
      en: "Available for software engineering opportunities",
      id: "Terbuka untuk peluang pengembangan perangkat lunak",
    },
  },
  links: {
    email: "arkanfarrel07@gmail.com",
    github: "https://github.com/ArkanFarrel",
    linkedin: "https://www.linkedin.com/in/nur-arkan-naka-farrel/",
  },
  placeholder: false,
};

export const heroCoreStack = [
  "TypeScript",
  "Next.js",
  "React",
  "Node.js",
  "PostgreSQL",
  "Gemini API",
] as const;

export interface AboutContent {
  summary: Localized<string>;
  paragraphs: Localized<string[]>;
  closingNote: Localized<string>;
  philosophy: Localized<string>;
  technicalFocus: Localized<string>;
  careerDirection: Localized<string>;
  placeholder: boolean;
}

export const aboutContent: AboutContent = {
  summary: {
    en: "Hi, I'm Nur Arkan Naka Farrel, an Information Systems student at BINUS University with a strong interest in software development and technology.",
    id: "Halo, saya Nur Arkan Naka Farrel, mahasiswa Sistem Informasi di BINUS University yang memiliki ketertarikan besar terhadap dunia pengembangan software dan teknologi.",
  },
  paragraphs: {
    en: [
      "Hi, I'm Nur Arkan Naka Farrel, an Information Systems student at BINUS University with a strong interest in software development and technology.",
      "I am interested in learning how technology can help solve real-world problems and turn ideas into useful digital solutions. My areas of interest include web development, information systems, full-stack development, and AI-powered application development.",
      "I enjoy learning new technologies, building various projects, and continuously developing my technical and problem-solving skills. Through every project I work on, I strive to build solutions that not only work reliably, but are also easy to use, efficient, and valuable to their users.",
      "I am always open to learning, collaborating, and exploring new opportunities in the technology industry.",
    ],
    id: [
      "Halo, saya Nur Arkan Naka Farrel, mahasiswa Sistem Informasi di BINUS University yang memiliki ketertarikan besar terhadap dunia pengembangan software dan teknologi.",
      "Saya tertarik mempelajari bagaimana teknologi dapat membantu menyelesaikan permasalahan nyata dan mengubah ide menjadi solusi digital yang bermanfaat. Bidang yang saya minati meliputi web development, sistem informasi, full-stack development, dan pengembangan aplikasi berbasis AI.",
      "Saya senang mempelajari teknologi baru, membangun berbagai project, serta terus mengembangkan kemampuan teknis dan problem-solving. Melalui setiap project yang saya kerjakan, saya berusaha menciptakan solusi yang tidak hanya berfungsi dengan baik, tetapi juga mudah digunakan, efisien, dan memberikan nilai bagi penggunanya.",
      "Saya selalu terbuka untuk belajar, berkolaborasi, dan mengeksplorasi peluang baru di industri teknologi.",
    ],
  },
  closingNote: {
    en: "Currently learning, building, and growing.",
    id: "Currently learning, building, and growing.",
  },
  philosophy: {
    en: "Prefer simple, verifiable architecture over unnecessary complexity. Write typed code that another engineer can read, test, and extend without guesswork.",
    id: "Mengutamakan arsitektur sederhana yang dapat diverifikasi dibanding kompleksitas yang tidak perlu. Menulis kode terketik yang mudah dibaca, diuji, dan dikembangkan kembali.",
  },
  technicalFocus: {
    en: "Modern React and Next.js frontends, RESTful backend services with Node.js or Laravel, relational and document databases, and workflow automation using Gemini API and n8n.",
    id: "Frontend modern dengan React dan Next.js, layanan backend dengan Node.js atau Laravel, basis data relasional maupun dokumen, serta otomasi alur kerja dengan Gemini API dan n8n.",
  },
  careerDirection: {
    en: "Growing toward full-stack engineering and software architecture roles where product quality, system reliability, and AI-assisted workflows come together.",
    id: "Berkembang menuju peran full-stack engineering dan arsitektur perangkat lunak yang memadukan kualitas produk, keandalan sistem, dan alur kerja berbantuan AI.",
  },
  placeholder: false,
};
