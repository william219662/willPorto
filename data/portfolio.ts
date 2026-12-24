// Semua isi web diedit di file ini. Field kosong ("") otomatis disembunyikan.
export const profile = {
  name: "William",
  role: "Frontend Developer",
  intro: "I build responsive web and mobile interfaces, and I keep improving with every project.",
  about: [
    "I'm a developer who enjoys turning ideas into clean, easy-to-use interfaces.",
    "I work with React and Tailwind CSS on the web, Laravel on the backend, and Flutter for mobile.",
  ],
  email: "",
  github: "",
  linkedin: "",
  cvUrl: "", // contoh: "/cv.pdf" (file ditaruh di public/)
  photo: "/profil.jpeg",
};

export const skills: Record<string, string[]> = {
  Languages: ["JavaScript", "PHP", "Dart", "HTML", "CSS"],
  Frontend: ["React", "Tailwind CSS"],
  Backend: ["Laravel"],
  Database: ["MySQL", "SQLite"],
  Mobile: ["Flutter"],
  Tools: ["Git", "GitHub", "VS Code"],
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