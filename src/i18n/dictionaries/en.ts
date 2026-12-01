type DeepString<T> = {
  readonly [K in keyof T]: T[K] extends string ? string : DeepString<T[K]>;
};

export const en = {
  meta: {
    title: "FARREL.DEV | Software Developer",
    description:
      "Building modern web applications, intelligent software solutions, and meaningful digital experiences.",
  },
  common: {
    skipToContent: "Skip to content",
    contentPending: "Content pending",
    close: "Close",
    menu: "Menu",
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
    backToHome: "Back to home",
    viewDetails: "View case study",
    externalLink: "Opens in a new tab",
  },
  nav: {
    about: "About",
    projects: "Projects",
    skills: "Skills",
    contact: "Contact",
    homeAriaLabel: "FARREL.DEV home",
    primaryAriaLabel: "Primary navigation",
  },
  theme: {
    label: "Theme",
    light: "Light",
    dark: "Dark",
    system: "System",
    switchAriaLabel: "Change color theme. Current mode:",
  },
  language: {
    label: "Language",
    switchToEn: "Switch language to English",
    switchToId: "Switch language to Indonesian",
    groupAriaLabel: "Language switcher",
  },
  hero: {
    supportingDescription:
      "Building modern web applications, intelligent software solutions, and meaningful digital experiences.",
    selectedWorkCta: "Selected Work",
    contactCta: "Get in Touch",
    availabilityLabel: "Availability",
    stackLabel: "Core Stack",
    featuredPreviewLabel: "Featured Showcase",
  },
  about: {
    sectionLabel: "About",
    heading: "Engineering clear, dependable software.",
    philosophyLabel: "Philosophy",
    focusLabel: "Technical Focus",
    directionLabel: "Career Direction",
    resumeCta: "Download Resume",
  },
  projects: {
    sectionLabel: "Selected Works",
    heading: "Projects built to solve real problems.",
    emptyState: "Project details will be published soon.",
    yearLabel: "Year",
    roleLabel: "Role",
    stackLabel: "Technology Stack",
    overviewLabel: "Project Overview",
    objectivesLabel: "Project Objectives",
    problemLabel: "Problem Statement",
    solutionLabel: "Proposed Solution",
    architectureLabel: "System Architecture",
    featuresLabel: "Main Features",
    processLabel: "Development Process",
    screenshotsLabel: "Screenshots",
    challengesLabel: "Challenges and Solutions",
    challengeItemLabel: "Challenge",
    solutionItemLabel: "Solution",
    lessonsLabel: "Lessons Learned",
    linksLabel: "Project Links",
    githubCta: "View Repository",
    demoCta: "Live Demo",
    previousProject: "Previous Project",
    nextProject: "Next Project",
    allProjects: "All Projects",
    caseStudyPending: "Full case study coming next",
    linksPendingDescription:
      "Repository and live demo links will be published once verified by the owner.",
    screenshotsPendingDescription:
      "High-resolution project screenshots will replace these schematics once provided.",
    detailsPendingDescription:
      "Detailed engineering notes for this section are awaiting owner confirmation.",
  },
  skills: {
    sectionLabel: "Technical Skills",
    heading: "Tools and technologies used in production.",
    usedInProjects: "Used in projects",
  },
  journey: {
    sectionLabel: "Experience & Education",
    heading: "Academic background and development path.",
    educationLabel: "Education",
    experienceLabel: "Experience",
    certificationsLabel: "Certifications",
    achievementsLabel: "Achievements",
    milestonesLabel: "Development Journey",
  },
  contact: {
    sectionLabel: "Contact",
    heading: "Start a conversation.",
    closingStatement:
      "Open to software development opportunities, technical collaborations, and thoughtful engineering discussions.",
    directLinksLabel: "Direct Channels",
    emailLabel: "Email",
    githubLabel: "GitHub",
    linkedinLabel: "LinkedIn",
    channelsPendingTitle: "Direct links pending owner details",
    channelsPendingDescription:
      "Public email, GitHub, and LinkedIn links will appear here once provided so there are no broken links.",
    formPendingTitle: "Interactive contact form",
    formPendingDescription:
      "Validated contact submission with Zod, spam protection, rate limiting, and Resend email delivery will be activated in Phase 6.",
    form: {
      nameLabel: "Name",
      namePlaceholder: "Your full name",
      emailLabel: "Email",
      emailPlaceholder: "you@example.com",
      subjectLabel: "Subject",
      subjectPlaceholder: "Project inquiry or opportunity",
      messageLabel: "Message",
      messagePlaceholder: "Share context, timeline, or how I can help.",
      submitCta: "Send Message",
      sendingCta: "Sending...",
      successTitle: "Message sent",
      successDescription:
        "Thank you for reaching out. Your message has been received and I will respond shortly.",
      errorTitle: "Unable to send message",
      errorGeneric:
        "Something went wrong while sending your message. Please try again or email directly.",
      errorRateLimit:
        "Too many messages sent recently. Please wait a few minutes before trying again.",
      validation: {
        nameRequired: "Please enter your name.",
        nameTooShort: "Name must be at least 2 characters.",
        emailInvalid: "Please enter a valid email address.",
        subjectRequired: "Please enter a subject.",
        subjectTooShort: "Subject must be at least 3 characters.",
        messageRequired: "Please enter your message.",
        messageTooShort: "Message must be at least 10 characters.",
      },
    },
  },
  notFound: {
    code: "404",
    heading: "Page not found.",
    description:
      "The page or project you requested does not exist or has been moved.",
    homeCta: "Return to Home",
    projectsCta: "View Selected Works",
  },
  phase2Showcase: {
    label: "Phase 2 Foundation",
    heading: "Design system and UI primitives.",
    description:
      "Reusable editorial layout primitives, accessible Radix UI components, compile-time synchronized bilingual dictionaries, and reduced-motion aware wrappers.",
    openSheetCta: "Preview Mobile Sheet",
    sheetTitle: "Navigation Drawer Preview",
    sheetDescription:
      "Accessible Radix dialog drawer with focus trap and Escape dismissal.",
    controlsLabel: "Interactive Controls",
    typographyLabel: "Typography Scale",
    gridLabel: "Editorial Grid",
    primitivesLabel: "UI Primitives",
    formPreviewLabel: "Form Inputs Preview",
    placeholderPreviewTitle: "Pending owner content",
    placeholderPreviewBody:
      "Missing personal or project details render explicitly as placeholders so nothing is ever fabricated.",
  },
} as const;

export type Dictionary = DeepString<typeof en>;
