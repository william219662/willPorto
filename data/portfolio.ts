// Semua isi web diedit di file ini. Field kosong ("") otomatis disembunyikan.
export const profile = {
  name: "William",
  role: "Frontend Developer",
  intro: "I build responsive web and mobile interfaces, and I keep improving with every project.",
  about: [
    "I'm a developer who enjoys turning ideas into clean, easy-to-use interfaces.",
    "I work with React and Tailwind CSS on the web, Laravel on the backend, and Flutter for mobile.",
  ],
  email: "william219662@gmail.com", // ganti dengan email aslimu
  github: "https://github.com/william219662",
  linkedin: "https://www.linkedin.com/in/william-will-13028543a", // ganti dengan link LinkedIn aslimu
  cvUrl: "/William CV.pdf", // taruh file cv.pdf di folder public/
  photo: "/profil.jpeg",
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
    description: "Lost and found web application.",
    stack: [] as string[],
    demo: "",
    repo: "",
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
    url: "/certs/frontend_developer_react certificate.pdf",
  },
  {
    year: "2026",
    title: "Belajar Dasar Pemrograman Web",
    issuer: "Dicoding",
    badge: "DC",
    image: "",
    url: "/certs/sertifikat_course_123_6090993_241226104213.pdf",
  },
  {
    year: "2025",
    title: "Panitia Code Unity",
    issuer: "Universitas Esa Unggul",
    badge: "CU",
    image: "/certs/Panitia_William.png",
    url: "/certs/Panitia_William.png",
  },
];