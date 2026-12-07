import Image from "next/image";
import { ArrowDownToLine, ArrowUpRight, Award, GraduationCap, Mail, Trophy } from "lucide-react";
import { achievements, certs, education, experience, profile, skills } from "@/content/profile";
import { GithubIcon, LinkedinIcon } from "@/components/icons";
import CopyButton from "./CopyButton";
import ProjectsGrid from "./ProjectsGrid";

const COLORS = ["bg-n-1", "bg-n-2", "bg-n-3", "bg-n-4"];

function Section({ id, n, title, children }: { id: string; n: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 py-10 sm:py-14" aria-labelledby={`${id}-h`}>
      <div className="wrap">
        <div className="mb-7 flex flex-wrap items-end gap-3">
          <span className="nb-sticker">{n}</span>
          <h2 id={`${id}-h`} className="nb-h text-[clamp(2rem,6vw,4rem)]">
            {title}
          </h2>
        </div>
        {children}
      </div>
    </section>
  );
}

export function Hero() {
  return (
    <section className="py-10 sm:py-16" aria-labelledby="hero-h">
      <div className="wrap grid items-center gap-8 md:grid-cols-[1.5fr_1fr] md:gap-12">
        <div>
          <span className="nb-sticker mb-5">Hello, world! 👋</span>
          <h1 id="hero-h" className="nb-h text-[clamp(2.4rem,8vw,5.5rem)]">
            {profile.name}
          </h1>
          <p className="mt-4 text-[clamp(1.1rem,2.2vw,1.6rem)] font-bold leading-snug">PhD Scholar, Computer Science · IIT Madras</p>
          <p className="mt-3 max-w-2xl text-[clamp(1rem,1.6vw,1.2rem)] leading-relaxed">
            Systems for AI: the performance and energy efficiency of inference stacks and agentic workloads, from the OS network stack up.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#experience" className="nb-btn">
              Research <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a href="#projects" className="nb-btn plain">
              Projects
            </a>
            <a href="#contact" className="nb-btn plain">
              <Mail size={18} aria-hidden="true" /> Contact
            </a>
            {profile.resume && (
              <a href={profile.resume} className="nb-btn plain" download>
                <ArrowDownToLine size={18} aria-hidden="true" /> CV
              </a>
            )}
          </div>
        </div>
        <div className="mx-auto w-full max-w-xs md:max-w-none">
          <div className="nb overflow-hidden">
            <Image src={profile.photo} alt={`Portrait of ${profile.name}`} width={622} height={621} priority sizes="(min-width: 768px) 30vw, 70vw" className="block h-auto w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function About() {
  return (
    <Section id="about" n="01" title="About">
      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="nb p-5 sm:p-7">
          <p className="mb-4 text-lg font-bold leading-relaxed sm:text-xl">{profile.summary}</p>
          {profile.bio.map((b, i) => (
            <p key={i} className="mb-3 leading-relaxed last:mb-0">
              {b}
            </p>
          ))}
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Interests">
            {profile.interests.map((t, i) => (
              <li key={t} className={`nb-chip ${i % 2 ? "" : "fill"}`}>
                {t}
              </li>
            ))}
          </ul>
        </div>
        <aside className="nb p-5 sm:p-7">
          <h3 className="nb-h mb-3 text-2xl">Right now</h3>
          <ul className="space-y-3 font-bold">
            {profile.now.map((x) => (
              <li key={x} className="flex gap-2">
                <span aria-hidden="true">▶</span>
                {x}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </Section>
  );
}

export function Experience() {
  return (
    <Section id="experience" n="02" title="Experience">
      <ol className="relative space-y-6 border-l-[3px] border-n-ink pl-5 sm:pl-8">
        {experience.map((e, i) => (
          <li key={e.slug} className="relative">
            <span className={`absolute -left-[1.85rem] top-5 h-4 w-4 border-[3px] border-n-ink sm:-left-[2.6rem] sm:h-5 sm:w-5 ${COLORS[i % 4]}`} aria-hidden="true" />
            <article className="nb nb-card-hover">
              <header className={`${COLORS[i % 4]} flex flex-wrap items-center justify-between gap-2 border-b-[3px] border-n-ink px-4 py-2.5`} style={{ color: "#111" }}>
                <h3 className="text-lg font-black sm:text-xl">
                  {e.role} <span className="font-bold opacity-70">@</span> {e.org}
                </h3>
                <span className="nb-chip">{e.kind}</span>
              </header>
              <div className="p-4 sm:p-5">
                <p className="mb-3 text-sm font-bold opacity-75">
                  {e.period} · {e.place}
                </p>
                <ul className="space-y-1.5 leading-relaxed">
                  {e.points.map((p) => (
                    <li key={p} className="flex gap-2">
                      <span aria-hidden="true" className="font-black">→</span>
                      {p}
                    </li>
                  ))}
                </ul>
                <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Stack">
                  {e.stack.map((s) => (
                    <li key={s} className="nb-chip">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Projects() {
  return (
    <Section id="projects" n="03" title="Projects">
      <ProjectsGrid />
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills" n="04" title="Skills">
      <div className="grid gap-5 md:grid-cols-2">
        {skills.map((g, i) => (
          <div key={g.group} className="nb">
            <h3 className={`${COLORS[i % 4]} border-b-[3px] border-n-ink px-4 py-2 text-lg font-black uppercase`} style={{ color: "#111" }}>
              {g.group}
            </h3>
            <ul className="flex flex-wrap gap-2 p-4">
              {g.items.map((s) => (
                <li key={s} className="nb-chip !text-sm">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education" n="05" title="Education">
      <div className="grid gap-5 lg:grid-cols-2">
        {education.map((e, i) => (
          <article key={e.degree} className="nb p-5">
            <div className="mb-3 flex items-start gap-3">
              <span className={`nb-flat ${COLORS[i * 2]} grid h-12 w-12 shrink-0 place-items-center`} style={{ color: "#111" }}>
                <GraduationCap aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-xl font-black leading-tight">{e.degree}</h3>
                <p className="font-bold">
                  {e.school} · {e.period}
                </p>
                <p className="text-sm opacity-75">{e.note}</p>
              </div>
            </div>
            <p className="nb-chip fill mb-3 !text-base">{e.grade}</p>
            <ul className="flex flex-wrap gap-1.5" aria-label="Coursework">
              {e.courses.map((c) => (
                <li key={c} className="nb-chip">
                  {c}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  );
}

export function Credentials() {
  return (
    <Section id="certs" n="06" title="Credentials">
      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <h3 className="nb-h mb-3 flex items-center gap-2 text-2xl">
            <Award aria-hidden="true" /> Certifications
          </h3>
          <ul className="space-y-3">
            {certs.map((c, i) => (
              <li key={c.title + c.when} className="nb flex items-center gap-3 p-3">
                <span className={`nb-flat ${COLORS[i % 4]} grid h-11 min-w-11 shrink-0 place-items-center px-1 text-sm font-black`} style={{ color: "#111" }}>
                  {c.score ?? "✓"}
                </span>
                <div>
                  <p className="font-black leading-tight">{c.title}</p>
                  <p className="text-sm font-semibold opacity-75">
                    {c.issuer} · {c.when}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="nb-h mb-3 flex items-center gap-2 text-2xl">
            <Trophy aria-hidden="true" /> Achievements
          </h3>
          <ul className="space-y-3">
            {achievements.map((a, i) => (
              <li key={a.title} className={`nb p-4 ${i === 0 ? "bg-n-1" : ""}`} style={i === 0 ? { background: "var(--n-1)", color: "#111" } : undefined}>
                <p className="text-lg font-black leading-tight">{a.title}</p>
                <p className="text-sm font-semibold opacity-80">{a.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

export function Contact() {
  return (
    <Section id="contact" n="07" title="Contact">
      <div className="nb p-5 sm:p-8" style={{ background: "var(--n-card)" }}>
        <p className="nb-h text-[clamp(1.6rem,4vw,2.8rem)]">Research discussions and collaborations</p>
        <p className="mt-3 max-w-2xl text-lg font-medium">The best way to reach me is by email.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={profile.social.email.href} className="nb-btn c2">
            <Mail size={18} aria-hidden="true" /> {profile.email}
          </a>
          <CopyButton text={profile.email} />
          <a href={profile.social.github.href} target="_blank" rel="noopener noreferrer" className="nb-btn plain">
            <GithubIcon size={18} /> GitHub
          </a>
          <a href={profile.social.linkedin.href} target="_blank" rel="noopener noreferrer" className="nb-btn c4">
            <LinkedinIcon size={18} /> LinkedIn
          </a>
          {profile.resume && (
            <a href={profile.resume} className="nb-btn c3" download>
              <ArrowDownToLine size={18} aria-hidden="true" /> Resume
            </a>
          )}
        </div>
      </div>
    </Section>
  );
}

export function Footer() {
  return (
    <footer className="mt-6 border-t-[3px] border-n-ink bg-n-ink pb-24 pt-8 text-n-bg lg:pb-8">
      <div className="wrap flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="font-bold">
          © {new Date().getFullYear()} {profile.name}. Built with Next.js &amp; too much coffee. 
        </p>
        <a href="/terminal" className="nb-btn sm c3" style={{ color: "#111" }}>
          Terminal view
        </a>
      </div>
    </footer>
  );
}
