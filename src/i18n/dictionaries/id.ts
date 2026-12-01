import type { Dictionary } from "./en";

export const id: Dictionary = {
  meta: {
    title: "FARREL.DEV | Software Developer",
    description:
      "Membangun aplikasi web modern, solusi perangkat lunak cerdas, dan pengalaman digital yang bermakna.",
  },
  common: {
    skipToContent: "Langsung ke konten",
    contentPending: "Konten menyusul",
    close: "Tutup",
    menu: "Menu",
    openMenu: "Buka menu navigasi",
    closeMenu: "Tutup menu navigasi",
    backToHome: "Kembali ke beranda",
    viewDetails: "Lihat studi kasus",
    externalLink: "Terbuka di tab baru",
  },
  nav: {
    about: "Tentang",
    projects: "Proyek",
    skills: "Keahlian",
    contact: "Kontak",
    homeAriaLabel: "Beranda FARREL.DEV",
    primaryAriaLabel: "Navigasi utama",
  },
  theme: {
    label: "Tema",
    light: "Terang",
    dark: "Gelap",
    system: "Sistem",
    switchAriaLabel: "Ubah tema warna. Mode saat ini:",
  },
  language: {
    label: "Bahasa",
    switchToEn: "Ganti bahasa ke Inggris",
    switchToId: "Ganti bahasa ke Indonesia",
    groupAriaLabel: "Pemilih bahasa",
  },
  hero: {
    supportingDescription:
      "Membangun aplikasi web modern, solusi perangkat lunak cerdas, dan pengalaman digital yang bermakna.",
    selectedWorkCta: "Karya Pilihan",
    contactCta: "Hubungi Saya",
    availabilityLabel: "Ketersediaan",
    stackLabel: "Teknologi Utama",
    featuredPreviewLabel: "Pratinjau Karya",
  },
  about: {
    sectionLabel: "Tentang",
    heading: "Merancang perangkat lunak yang jelas dan andal.",
    philosophyLabel: "Filosofi",
    focusLabel: "Fokus Teknis",
    directionLabel: "Arah Karier",
    resumeCta: "Unduh CV",
  },
  projects: {
    sectionLabel: "Karya Pilihan",
    heading: "Proyek yang dibangun untuk menyelesaikan masalah nyata.",
    emptyState: "Detail proyek akan segera dipublikasikan.",
    yearLabel: "Tahun",
    roleLabel: "Peran",
    stackLabel: "Tumpukan Teknologi",
    overviewLabel: "Ringkasan Proyek",
    objectivesLabel: "Tujuan Proyek",
    problemLabel: "Rumusan Masalah",
    solutionLabel: "Solusi yang Dirancang",
    architectureLabel: "Arsitektur Sistem",
    featuresLabel: "Fitur Utama",
    processLabel: "Proses Pengembangan",
    screenshotsLabel: "Tangkapan Layar",
    challengesLabel: "Tantangan dan Solusi",
    challengeItemLabel: "Tantangan",
    solutionItemLabel: "Solusi",
    lessonsLabel: "Pembelajaran",
    linksLabel: "Tautan Proyek",
    githubCta: "Lihat Repositori",
    demoCta: "Demo Langsung",
    previousProject: "Proyek Sebelumnya",
    nextProject: "Proyek Berikutnya",
    allProjects: "Semua Proyek",
    caseStudyPending: "Studi kasus lengkap menyusul",
    linksPendingDescription:
      "Tautan repositori dan demo langsung akan ditampilkan setelah dikonfirmasi pemilik.",
    screenshotsPendingDescription:
      "Tangkapan layar proyek beresolusi tinggi akan menggantikan skematik ini setelah tersedia.",
    detailsPendingDescription:
      "Catatan teknis rinci untuk bagian ini menunggu konfirmasi pemilik.",
  },
  skills: {
    sectionLabel: "Keahlian Teknis",
    heading: "Alat dan teknologi yang digunakan dalam proyek.",
    usedInProjects: "Digunakan pada proyek",
  },
  journey: {
    sectionLabel: "Pengalaman & Pendidikan",
    heading: "Latar belakang akademik dan perjalanan pengembangan.",
    educationLabel: "Pendidikan",
    experienceLabel: "Pengalaman",
    certificationsLabel: "Sertifikasi",
    achievementsLabel: "Pencapaian",
    milestonesLabel: "Perjalanan Pengembangan",
  },
  contact: {
    sectionLabel: "Kontak",
    heading: "Mulai percakapan.",
    closingStatement:
      "Terbuka untuk peluang pengembangan perangkat lunak, kolaborasi teknis, dan diskusi rekayasa sistem.",
    directLinksLabel: "Saluran Langsung",
    emailLabel: "Email",
    githubLabel: "GitHub",
    linkedinLabel: "LinkedIn",
    channelsPendingTitle: "Tautan langsung menunggu data pemilik",
    channelsPendingDescription:
      "Email publik, GitHub, dan LinkedIn akan tampil di sini setelah dikonfirmasi agar tidak ada tautan mati.",
    formPendingTitle: "Formulir kontak interaktif",
    formPendingDescription:
      "Pengiriman pesan tervalidasi dengan Zod, proteksi spam, pembatasan laju, dan pengiriman email Resend akan diaktifkan pada Fase 6.",
    form: {
      nameLabel: "Nama",
      namePlaceholder: "Nama lengkap Anda",
      emailLabel: "Email",
      emailPlaceholder: "anda@contoh.com",
      subjectLabel: "Subjek",
      subjectPlaceholder: "Pertanyaan proyek atau peluang kerja",
      messageLabel: "Pesan",
      messagePlaceholder:
        "Bagikan konteks, jadwal, atau hal yang dapat saya bantu.",
      submitCta: "Kirim Pesan",
      sendingCta: "Mengirim...",
      successTitle: "Pesan terkirim",
      successDescription:
        "Terima kasih sudah menghubungi. Pesan Anda telah diterima dan akan segera saya balas.",
      errorTitle: "Gagal mengirim pesan",
      errorGeneric:
        "Terjadi kendala saat mengirim pesan. Silakan coba lagi atau kirim email secara langsung.",
      errorRateLimit:
        "Terlalu banyak pesan dikirim dalam waktu singkat. Mohon tunggu beberapa menit sebelum mencoba lagi.",
      validation: {
        nameRequired: "Mohon masukkan nama Anda.",
        nameTooShort: "Nama minimal terdiri dari 2 karakter.",
        emailInvalid: "Mohon masukkan alamat email yang valid.",
        subjectRequired: "Mohon masukkan subjek pesan.",
        subjectTooShort: "Subjek minimal terdiri dari 3 karakter.",
        messageRequired: "Mohon tulis pesan Anda.",
        messageTooShort: "Pesan minimal terdiri dari 10 karakter.",
      },
    },
  },
  notFound: {
    code: "404",
    heading: "Halaman tidak ditemukan.",
    description:
      "Halaman atau proyek yang Anda cari tidak tersedia atau telah dipindahkan.",
    homeCta: "Kembali ke Beranda",
    projectsCta: "Lihat Karya Pilihan",
  },
  phase2Showcase: {
    label: "Fondasi Fase 2",
    heading: "Sistem desain dan primitif antarmuka.",
    description:
      "Primitif tata letak editorial yang dapat digunakan ulang, komponen Radix UI yang aksesibel, kamus dwibahasa tersinkronisasi saat kompilasi, dan pembungkus animasi yang menghormati preferensi gerak.",
    openSheetCta: "Pratinjau Panel Seluler",
    sheetTitle: "Pratinjau Panel Navigasi",
    sheetDescription:
      "Dialog Radix aksesibel dengan jebakan fokus dan penutupan lewat tombol Escape.",
    controlsLabel: "Kontrol Interaktif",
    typographyLabel: "Skala Tipografi",
    gridLabel: "Grid Editorial",
    primitivesLabel: "Primitif UI",
    formPreviewLabel: "Pratinjau Input Formulir",
    placeholderPreviewTitle: "Konten pemilik tertunda",
    placeholderPreviewBody:
      "Data pribadi atau detail proyek yang belum tersedia ditampilkan secara eksplisit sebagai placeholder agar tidak ada informasi buatan.",
  },
};
