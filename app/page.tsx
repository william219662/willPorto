import Atmosphere from "@/components/Atmosphere";
import Navbar from "@/components/Navbar";
import {
  certificates,
  education,
  experiences,
  profile,
  projects,
  skills,
} from "@/data/portfolio";

// Nama class ikon dari devicon.dev. Tambah di sini kalau ada skill baru.
const icons: Record<string, string> = {
  JavaScript: "javascript-plain",
  PHP: "php-plain",
  Dart: "dart-plain",
  Python: "python-plain",
  HTML: "html5-plain",
  CSS: "css3-plain",
  React: "react-original",
  "Tailwind CSS": "tailwindcss-original",
  Laravel: "laravel-original",
  MySQL: "mysql-original",
  SQLite: "sqlite-plain",
  Supabase: "supabase-plain",
  Flutter: "flutter-plain",
  Figma: "figma-plain",
  Canva: "canva-original",
  Git: "git-plain",
  GitHub: "github-original",
  "VS Code": "vscode-plain",
  Vercel: "vercel-original",
};

// Ikon SVG lokal di folder public/ untuk skill yang tidak ada di devicon.
const customIcons: Record<string, string> = {
  Laragon: "/laragon.svg",
};

export default function Home() {
  const email = profile.email || "william219662@gmail.com";

  return (
    <>
      <link
        rel="stylesheet"
        precedence="default"
        href="https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/devicon.min.css"
      />
      <Atmosphere />
      <Navbar name={profile.name} />

      <main>
        <section id="home" className="wrap hero">
          <div>
            <p className="meta">Indonesia · GMT+7</p>
            <h1>{profile.name}</h1>
            <p className="role">{profile.role}</p>
            <p className="muted">{profile.intro}</p>
            <div className="row">
              <a href="#projects" className="btn solid">
                View works
              </a>
              <a href="#contact" className="btn">
                Get in touch
              </a>
            </div>
          </div>
          {profile.photo && (
            <div className="portrait-wrap">
              <div className="portrait">
                <img src={profile.photo} alt={`Portrait of ${profile.name}`} />
              </div>
              <div className="portrait-cap">
                <strong>{profile.name}</strong>
                {profile.role}
              </div>
            </div>
          )}
        </section>

        <section id="about" className="wrap">
          <h2>About</h2>
          <div className="about-grid">
            <div className="about-text">
              {profile.about.map((t) => (
                <p key={t}>{t}</p>
              ))}
              {profile.cvUrl && (
                <a href={profile.cvUrl} target="_blank" rel="noopener noreferrer" className="btn">
                  View CV
                </a>
              )}
            </div>

            <aside className="edu">
              <p className="edu-label">Education</p>
              {education.map((e) => (
                <div key={e.school}>
                  <h3>{e.school}</h3>
                  <p>{e.major}</p>
                  <p className="muted">{e.period}</p>
                </div>
              ))}
            </aside>
          </div>
        </section>

        <section id="skills" className="wrap">
          <h2>Skills</h2>
          <div className="skills">
            {Object.entries(skills).flatMap(([group, list]) =>
              list.map((name) => (
                <div key={`${group}-${name}`} className="skill">
                  {customIcons[name] ? (
                    <img
                      src={customIcons[name]}
                      alt={name}
                      className="skill-img"
                    />
                  ) : (
                    <i
                      className={
                        icons[name]
                          ? `devicon-${icons[name]}`
                          : "devicon-devicon-plain"
                      }
                    />
                  )}
                  <h3>{name}</h3>
                  <small>{group}</small>
                </div>
              )),
            )}
          </div>
        </section>

        <section id="projects" className="wrap">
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
                  {p.demo && (
                    <a href={p.demo} className="btn">
                      Live demo
                    </a>
                  )}
                  {p.repo && (
                    <a href={p.repo} className="btn">
                      Source code
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="wrap">
          <h2>Experience</h2>
          {experiences.map((e) => (
            <div key={e.title} className="timeline">
              <h3>{e.title}</h3>
              <p className="muted">
                {e.place}, {e.year}
              </p>
            </div>
          ))}
        </section>

        <section id="certificates" className="wrap">
          <div className="section-head">
            <span className="eyebrow">Certificates</span>
            <h2 className="h2">
              Continuous <span className="muted">learning.</span>
            </h2>
          </div>

          <div className="certs">
            {certificates.map((c) => {
              const isPdf = Boolean(c.url && /\.pdf(?:$|[?#])/i.test(c.url));
              const pdfSrc =
                isPdf && c.url
                  ? `${c.url.split("#")[0]}#page=1&toolbar=0&navpanes=0&scrollbar=0&view=FitH`
                  : "";

              const cardContent = (
                <>
                  <div className="cert-art">
                    {c.image ? (
                      <img src={c.image} alt={c.title} />
                    ) : pdfSrc ? (
                      <iframe
                        src={pdfSrc}
                        title={c.title}
                        tabIndex={-1}
                        loading="lazy"
                      />
                    ) : (
                      <>
                        <div className="seal">
                          <span>{c.badge}</span>
                        </div>
                        <div className="lines" aria-hidden="true">
                          <i />
                          <i />
                          <i />
                        </div>
                      </>
                    )}
                  </div>

                  <div className="cert-body">
                    <span className="cert-y">{c.year}</span>
                    <h3 className="cert-t">{c.title}</h3>
                    <span className="cert-i">{c.issuer}</span>
                    {c.url && (
                      <span className="cert-v">
                        {isPdf ? "View certificate ↗" : "View credential ↗"}
                      </span>
                    )}
                  </div>
                </>
              );

              return c.url ? (
                <a
                  key={`${c.year}-${c.title}`}
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cert"
                >
                  {cardContent}
                </a>
              ) : (
                <article key={`${c.year}-${c.title}`} className="cert">
                  {cardContent}
                </article>
              );
            })}
          </div>
        </section>

        <section id="contact" className="contact">
          <div className="contact-glow" aria-hidden="true" />
          <div className="wrap">
            <span className="eyebrow">Contact</span>
           <h2 className="big">
  Reach out
  <br />
  if <span className="thin">it</span>{" "}
  <span className="glow-text">clicks.</span>
</h2>
            <div className="contact-row">
              <a className="mail" href={`mailto:${email}`}>
                {email}
              </a>
              <div className="socials">
                <a
                  href={profile.linkedin || "#contact"}
                  target={profile.linkedin ? "_blank" : undefined}
                  rel={profile.linkedin ? "noopener noreferrer" : undefined}
                >
                  LinkedIn
                </a>
                <a
                  href={profile.github || "#contact"}
                  target={profile.github ? "_blank" : undefined}
                  rel={profile.github ? "noopener noreferrer" : undefined}
                >
                  GitHub
                </a>
                <a
                  href={profile.cvUrl || "#contact"}
                  target={profile.cvUrl ? "_blank" : undefined}
                  rel={profile.cvUrl ? "noopener noreferrer" : undefined}
                >
                  CV
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <span>© 2026 {profile.name}</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </>
  );
}