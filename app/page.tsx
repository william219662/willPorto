import Atmosphere from "@/components/Atmosphere";
import { experiences, profile, projects, skills } from "@/data/portfolio";

const nav = ["About", "Skills", "Projects", "Experience", "Contact"];

// Nama class ikon dari devicon.dev. Tambah di sini kalau ada skill baru.
const icons: Record<string, string> = {
  JavaScript: "javascript-plain", PHP: "php-plain", Dart: "dart-plain",
  HTML: "html5-plain", CSS: "css3-plain", React: "react-original",
  "Tailwind CSS": "tailwindcss-original", Laravel: "laravel-original",
  MySQL: "mysql-original", SQLite: "sqlite-plain", Flutter: "flutter-plain",
  Git: "git-plain", GitHub: "github-original", "VS Code": "vscode-plain",
};

export default function Home() {
  const links = [
    ["GitHub", profile.github],
    ["LinkedIn", profile.linkedin],
    ["Email", profile.email && `mailto:${profile.email}`],
  ].filter(([, href]) => href);

  return (
    <>
      <link rel="stylesheet" precedence="default" href="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/devicon.min.css" />
      <Atmosphere />
      <header>
        <nav className="wrap">
          <a href="#home" className="logo">{profile.name}</a>
          {nav.map((n) => <a key={n} href={`#${n.toLowerCase()}`}>{n}</a>)}
        </nav>
      </header>

      <main className="wrap">
        <section id="home" className="hero">
          <div>
            <p className="meta">Indonesia · GMT+7</p>
            <h1>{profile.name}</h1>
            <p className="role">{profile.role}</p>
            <p className="muted">{profile.intro}</p>
            <div className="row">
              <a href="#projects" className="btn solid">View selected work</a>
              <a href="#contact" className="btn">Get in touch</a>
            </div>
          </div>
          {profile.photo && (
            <div className="portrait">
              <img src={profile.photo} alt={`Portrait of ${profile.name}`} />
            </div>
          )}
        </section>

        <section id="about">
          <h2>About</h2>
          {profile.about.map((t) => <p key={t} className="statement">{t}</p>)}
          {profile.cvUrl && <a href={profile.cvUrl} download className="btn">Download CV</a>}
        </section>

        <section id="skills">
          <h2>Skills</h2>
          <div className="skills">
            {Object.entries(skills).flatMap(([group, list]) =>
              list.map((name) => (
                <div key={`${group}-${name}`} className="skill">
                  <i className={icons[name] ? `devicon-${icons[name]}` : "devicon-devicon-plain"} />
                  <h3>{name}</h3>
                  <small>{group}</small>
                </div>
              )),
            )}
          </div>
        </section>

        <section id="projects">
          <h2>Projects</h2>
          <div className="cards">
            {projects.map((p) => (
              <article key={p.name} className="card">
                <div className="preview">
                  <span>● ● ●</span>
                  <strong>{p.name}</strong>
                </div>
                <h3>{p.name}</h3>
                <p className="muted">{p.description}</p>
                {p.stack.length > 0 && <p>{p.stack.join(", ")}</p>}
                <div className="row">
                  {p.demo && <a href={p.demo} className="btn">Live demo</a>}
                  {p.repo && <a href={p.repo} className="btn">Source code</a>}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience">
          <h2>Experience</h2>
          {experiences.map((e) => (
            <div key={e.title} className="timeline">
              <h3>{e.title}</h3>
              <p className="muted">{e.place}, {e.year}</p>
            </div>
          ))}
        </section>

        <section id="contact">
          <h2 className="big">
            Let’s make something <span className="glow-text">great.</span>
          </h2>
          <div className="row">
            {links.map(([label, href]) => <a key={label} href={href} className="btn">{label}</a>)}
          </div>
        </section>
      </main>
      <footer className="wrap muted">© 2026 {profile.name}</footer>
    </>
  );
}
