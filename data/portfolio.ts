// Semua isi web diedit di file ini. Field kosong ("") otomatis disembunyikan.
export const profile = {
  name: "William",
  role: "Fullstack Web Developer",
  intro: "IT Student who builds responsive web and mobile apps, and keep improving with every project.",
  about: [
    "I'm an Informatics Engineering student at Universitas Esa Unggul with a growing interest in technology and digital product development.",
    "I believe that good digital experiences go beyond how things look. They should be meaningful, intuitive, and genuinely useful. I'm continuously learning, exploring new ideas, and working towards becoming a developer who can turn concepts into thoughtful digital experiences.",
  ],
    email: "william219662@gmail.com",
  github: "https://github.com/william219662",
  linkedin: "https://www.linkedin.com/in/william-will-13028543a",
  instagram: "https://www.instagram.com/will_1_am_/",
  cvUrl: "/William CV.pdf",
  photo: "/profil.jpg",
};

export const skills: Record<string, string[]> = {
  Languages: ["JavaScript", "PHP", "Dart", "Python", "HTML", "CSS"],
  Frontend: ["React", "Tailwind CSS"],
  Backend: ["Laravel"],
  Database: ["MySQL", "SQLite", "Supabase"],
  Mobile: ["Flutter"],
  Design: ["Figma", "Canva"],
  Tools: ["Git", "GitHub", "VS Code", "Vercel", "Laragon"],
};

export const projects = [
  {
    name: "FoundIt",
    logo: "/foundit_logo.png",
    year: "2025",
    description: "A web-based Lost and Found platform that helps users report, discover, and recover lost belongings.",
    stack: [] as string[],
    demo: "",
    repo: "https://github.com/aliakbaridrus/FOUNDIT", // isi link repo GitHub FoundIt
    image: "projects/FoundIt.png", // contoh: "/projects/foundit.png"
  },
    {
    name: "CampusPulse",
    logo: "/campuspulse_logo.png",
    year: "2026",
    description: "A Flutter-based academic mobile app for managing attendance, class schedules, and academic activities for students, lecturers, and admins.",
    stack: [] as string[],
    demo: "",
    repo: "https://github.com/Satria-IDN/App-Kampus_Pemograman-Mobile", // isi link repo GitHub FoundIt
    image: "projects/CampusPulse.png", // contoh: "/projects/foundit.png"
  },
];

export const experiences = [
  { title: "Penilai, Code Unity", place: "Universitas Esa Unggul Bekasi", year: "2025" },
];

export const certificates = [
  {
    year: "2026",
    title: "Frontend Developer (React)",
    issuer: "HackerRank",
    badge: "HR",
    image: "",
    url: "certs/frontend_developer_react certificate.pdf",
  },
  {
    year: "2026",
    title: "Belajar Dasar Pemrograman Web",
    issuer: "Dicoding",
    badge: "DC",
    image: "",
    url: "certs/sertifikat_course_123_6090993_241226104213.pdf",
  },
  {
    year: "2025",
    title: "Panitia Code Unity",
    issuer: "Universitas Esa Unggul",
    badge: "CU",
    image: "certs/Panitia_William.png",
    url: "certs/Panitia_William.png",
  },
  {
    year: "2026",
    title: "Fundamental of Assistant Web Developer - Nasional",
    issuer: "Digital Talent Scholarship",
    badge: "DTS",
    image: "",
    url: "certs/Sertifikat_WILLIAM_Fundamental of Assistant Web Developer - Nasional.pdf",
  },
  {
    year: "2025",
    title: "Samsung Innovation Campus Batch 7: Stage 1",
    issuer: "Samsung Electronics",
    badge: "SIC",
    image: "",
    url: "certs/William.pdf",
  },
];

export const education = [
  {
    school: "Universitas Esa Unggul",
    major: "Informatics Engineering",
    period: "2024 - Present",
    logo: "/logo_esaunggul.webp",
  },
];