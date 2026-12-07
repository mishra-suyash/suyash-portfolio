import { achievements, certs, education, experience, profile, projects, skills } from "@/content/profile";

export type FsNode =
  | { t: "d"; kids: Record<string, FsNode>; hidden?: boolean }
  | { t: "f"; text: string; href?: string; hidden?: boolean };

const f = (text: string, extra: Partial<{ href: string; hidden: boolean }> = {}): FsNode => ({ t: "f", text, ...extra });
const d = (kids: Record<string, FsNode>): FsNode => ({ t: "d", kids });

const projectText = (p: (typeof projects)[number]) =>
  [`# ${p.name}`, `${p.tagline}`, "", p.description, "", `stack : ${p.tags.join(", ")}`, `type  : ${p.category} (${p.year})`, ...p.links.map((l) => `${l.label.toLowerCase().padEnd(6)}: ${l.href}`)].join("\n");

const expText = (e: (typeof experience)[number]) =>
  [`# ${e.role} @ ${e.org}`, `${e.period} · ${e.place}`, "", ...e.points.map((p) => `- ${p}`), "", `stack: ${e.stack.join(", ")}`].join("\n");

export function buildFs(): FsNode {
  return d({
    "about.md": f([`# ${profile.name}`, profile.title, "", profile.summary, "", ...profile.bio].join("\n\n")),
    "contact.md": f(
      [`# Contact`, `email    : ${profile.email}`, `github   : ${profile.social.github.href}`, `linkedin : ${profile.social.linkedin.href}`].join("\n"),
    ),
    "skills.txt": f(skills.map((s) => `${s.group}\n  ${s.items.join(", ")}`).join("\n\n")),
    "achievements.txt": f(achievements.map((a) => `* ${a.title}\n    ${a.detail}`).join("\n")),
    projects: d(Object.fromEntries(projects.map((p) => [`${p.slug}.md`, f(projectText(p), { href: p.links[0]?.href })]))),
    experience: d(Object.fromEntries(experience.map((e) => [`${e.slug}.md`, f(expText(e))]))),
    education: d(
      Object.fromEntries(
        education.map((e) => [
          `${e.slug}.md`,
          f([`# ${e.degree}`, `${e.school} · ${e.period} · ${e.grade}`, "", `Coursework: ${e.courses.join("; ")}`].join("\n")),
        ]),
      ),
    ),
    certs: d(
      Object.fromEntries(
        certs.map((c, i) => [
          `${String(i + 1).padStart(2, "0")}-${c.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40)}.txt`,
          f(`${c.title}\n${c.issuer} · ${c.when}${c.score ? ` · score ${c.score}` : ""}${c.detail ? `\n${c.detail}` : ""}`),
        ]),
      ),
    ),
    ".secrets": {
      t: "d",
      hidden: true,
      kids: {
        "note.txt": f("You found the hidden folder. Nice.\nTry `sudo` - the password is a four-digit number from my GATE result.\nHint: `neofetch` has the number."),
      },
    },
    ".bashrc": f("# nothing to see here\nalias please='sudo'", { hidden: true }),
  });
}

/** Resolve a user path against cwd. Returns normalized segments (home = []) or null when it escapes. */
export function resolvePath(cwd: string, input: string): string[] {
  const base = cwd === "~" ? [] : cwd.replace(/^~\//, "").split("/");
  let parts: string[];
  if (!input || input === ".") parts = base;
  else if (input === "~") parts = [];
  else if (input.startsWith("~/")) parts = input.slice(2).split("/");
  else if (input.startsWith("/")) parts = input.slice(1).split("/");
  else parts = [...base, ...input.split("/")];
  const out: string[] = [];
  for (const seg of parts) {
    if (!seg || seg === ".") continue;
    if (seg === "..") out.pop();
    else out.push(seg);
  }
  return out;
}

export function getNode(root: FsNode, segs: string[]): FsNode | null {
  let cur: FsNode = root;
  for (const s of segs) {
    if (cur.t !== "d" || !(s in cur.kids)) return null;
    cur = cur.kids[s];
  }
  return cur;
}

export const toCwd = (segs: string[]) => (segs.length ? `~/${segs.join("/")}` : "~");
