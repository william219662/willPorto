import Image from "next/image";
import Background from "@/components/Background";
import { experiences, profile, projects, skills } from "@/data/portfolio";

const nav = ["About", "Skills", "Projects", "Experience", "Contact"];
const button = "rounded-full px-6 py-3 text-sm font-semibold transition-colors";
const primary = `${button} bg-electric text-night hover:bg-ink`;
const secondary = `${button} border border-white/25 hover:border-electric`;

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section id={title.toLowerCase()} className="border-t border-white/10 py-20">
      <h2 className="mb-8 text-3xl font-semibold">{title}</h2>
      {children}
    </section>
  );
}

function Links({ items }: { items: [string, string][] }) {
  return items
    .filter(([, href]) => href)
    .map(([label, href]) => (
      <a key={label} href={href} className="text-electric underline underline-offset-4">
        {label}
      </a>
    ));
}

export default function Home() {
  return (
    <>
      <Background />

      <header className="sticky top-0 z-10 bg-night/80 backdrop-blur">
        <nav className="mx-auto flex max-w-4xl gap-6 overflow-x-auto px-6 py-4 text-sm text-mist">
          <a href="#home" className="mr-auto font-semibold text-ink">{profile.name}</a>
          {nav.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-ink">{item}</a>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-4xl px-6">
        <section
          id="home"
          className="flex min-h-[85svh] flex-col-reverse justify-center gap-10 py-10 md:flex-row md:items-center md:justify-between"
        >
          <div className="space-y-6">
            <h1 className="text-5xl font-semibold leading-tight sm:text-7xl">
              {profile.name}
              <span className="block text-2xl font-light text-mist sm:text-4xl">{profile.role}</span>
            </h1>
            <p className="max-w-xl text-lg text-mist">{profile.intro}</p>
            <div className="flex flex-wrap items-center gap-4">
              <a href="#projects" className={primary}>View my work</a>
              <a href="#contact" className={secondary}>Contact me</a>
              <Links items={[["GitHub", profile.github], ["LinkedIn", profile.linkedin]]} />
            </div>
          </div>

          {profile.photo && (
            // EDIT: glow saat hover
            <div className="relative aspect-[3/4] w-56 shrink-0 -translate-y-8 overflow-hidden rounded-2xl border-4 border-electric transition-shadow duration-300 hover:shadow-[0_0_20px_#3d8bff,0_0_60px_#3d8bff] md:w-80">
              <Image
                src={profile.photo}
                alt={`Portrait of ${profile.name}`}
                fill
                preload
                sizes="(max-width: 768px) 224px, 320px"
                className="scale-[1.35] object-cover"
              />
            </div>
          )}
        </section>

        <Section title="About">
          <div className="max-w-2xl space-y-4 text-mist">
            {profile.about.map((text) => <p key={text}>{text}</p>)}
          </div>
          {profile.cvUrl && (
            <a href={profile.cvUrl} download className={`${secondary} mt-6 inline-block`}>Download CV</a>
          )}
        </Section>

        <Section title="Skills">
          <dl className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {Object.entries(skills).map(([group, list]) => (
              <div key={group}>
                <dt className="font-semibold">{group}</dt>
                <dd className="text-mist">{list.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section title="Projects">
          <ul className="grid gap-6 sm:grid-cols-2">
            {projects.map((p) => (
              <li key={p.name} className="rounded-2xl border border-white/10 bg-night/70 p-6">
                <h3 className="text-xl font-semibold">{p.name}</h3>
                <p className="mt-2 text-mist">{p.description}</p>
                {p.stack.length > 0 && <p className="mt-3 text-sm">{p.stack.join(", ")}</p>}
                <div className="mt-4 flex gap-4">
                  <Links items={[["Live demo", p.demo], ["Source code", p.repo]]} />
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Experience">
          <ul className="space-y-6">
            {experiences.map((e) => (
              <li key={e.title}>
                <h3 className="font-semibold">{e.title}</h3>
                <p className="text-mist">{e.place}, {e.year}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Contact">
          <p className="mb-6 text-mist">Have a project or an opportunity? Get in touch.</p>
          <div className="flex flex-wrap items-center gap-4">
            {profile.email && <a href={`mailto:${profile.email}`} className={primary}>Email me</a>}
            <Links items={[["GitHub", profile.github], ["LinkedIn", profile.linkedin]]} />
          </div>
        </Section>
      </main>

      <footer className="px-6 py-8 text-center text-sm text-mist">© 2026 {profile.name}</footer>
    </>
  );
}