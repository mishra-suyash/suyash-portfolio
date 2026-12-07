"use client";

import type { ReactNode } from "react";
import { achievements, certs, education, experience, findProject, profile, projects, quotes, skills } from "@/content/profile";
import { termThemes } from "@/lib/themes";
import { getTermTheme, setTermTheme } from "@/lib/prefs";
import { buildFs, getNode, resolvePath, toCwd, type FsNode } from "./fs";
import { Banner } from "./Welcome";
import { Box, Cmd, catClass, Ext, Gap, Hd, Ln, Muted, Tag } from "./ui";

export type Ctx = {
  exec: (line: string) => void;
  print: (node: ReactNode) => void;
  clear: () => void;
  cwd: string;
  setCwd: (p: string) => void;
  history: string[];
  sudo: boolean;
  ruined: boolean;
  askPassword: () => void;
  ruin: () => void;
  reboot: () => void;
  goGui: () => void;
  toggleMatrix: (on?: boolean) => void;
  startedAt: number;
  mutate: (cls: string) => void;
};

export type Command = {
  name: string;
  desc: string;
  usage?: string;
  group: "portfolio" | "files" | "system" | "fun";
  aliases?: string[];
  hidden?: boolean;
  run: (args: string[], ctx: Ctx, raw: string) => ReactNode | void;
};

export const SUDO_PASSWORD = "1144";
export const fsRoot: FsNode = buildFs();

export { Banner };

/* ---------------------------------------------------------------- helpers */
const levenshtein = (a: string, b: string) => {
  const m = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) m[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return m[a.length][b.length];
};

const fmtUptime = (ms: number) => {
  const s = Math.floor(ms / 1000);
  const m = Math.floor(s / 60);
  return m > 0 ? `${m} min ${s % 60} sec` : `${s} sec`;
};

const openUrl = (href: string) => {
  if (typeof window !== "undefined") window.open(href, "_blank", "noopener,noreferrer");
};

const Rows = ({ rows }: { rows: [ReactNode, ReactNode][] }) => (
  <table className="t-table">
    <tbody>
      {rows.map(([a, b], i) => (
        <tr key={i}>
          <td>{a}</td>
          <td>{b}</td>
        </tr>
      ))}
    </tbody>
  </table>
);

const ProjectCard = ({ slug }: { slug: string }) => {
  const p = projects.find((x) => x.slug === slug)!;
  return (
    <Box title={p.name} badge={<span className={`t-badge ${catClass(p.category)}`}>{p.category} · {p.year}</span>}>
      <p className="ln"><em className="t-accent">{p.tagline}</em></p>
      <p className="ln">{p.description}</p>
      <p className="ln" style={{ marginTop: "0.4rem" }}>{p.tags.map((t) => <Tag key={t}>{t}</Tag>)}</p>
      {p.links.length > 0 && (
        <p className="ln">
          {p.links.map((l) => (
            <span key={l.href} style={{ marginRight: "1.5ch" }}>
              <Ext href={l.href}>{l.label} ↗</Ext>
            </span>
          ))}
        </p>
      )}
    </Box>
  );
};

const suggestFor = (name: string, cmds: Command[]) => {
  const all = cmds.filter((c) => !c.hidden).flatMap((c) => [c.name, ...(c.aliases ?? [])]);
  const best = all.map((n) => [n, levenshtein(name, n)] as const).sort((a, b) => a[1] - b[1])[0];
  return best && best[1] <= 2 ? best[0] : null;
};

/* ---------------------------------------------------------------- commands */
const commands: Command[] = [
  {
    name: "help",
    group: "system",
    desc: "List every command",
    aliases: ["?", "commands"],
    run: () => {
      const groups: [Command["group"], string][] = [
        ["portfolio", "Portfolio"],
        ["files", "Files"],
        ["system", "System"],
        ["fun", "Fun"],
      ];
      return (
        <>
          <Gap />
          {groups.map(([g, title]) => (
            <div key={g}>
              <Hd>{title}</Hd>
              <Rows
                rows={commands
                  .filter((c) => c.group === g && !c.hidden)
                  .map((c) => [<Cmd key={c.name} run={c.name}>{c.usage ?? c.name}</Cmd>, <Muted key="d">{c.desc}</Muted>])}
              />
              <Gap />
            </div>
          ))}
          <Ln>
            <span className="t-key">Tab</span> complete · <span className="t-key">↑</span>
            <span className="t-key">↓</span> history · <span className="t-key">Esc</span> clear line · <span className="t-key">Ctrl+L</span> clear ·{" "}
            <span className="t-key">Ctrl+C</span> cancel
          </Ln>
          <Ln>
            <Muted>Pro tip: </Muted>
            <Cmd run="man theme" /> explains any command.
          </Ln>
          <Gap />
        </>
      );
    },
  },
  {
    name: "about",
    group: "portfolio",
    desc: "Who am I?",
    run: () => (
      <>
        <Gap />
        <Hd>{profile.name}</Hd>
        <Ln>{profile.summary}</Ln>
        <Gap />
        {profile.bio.map((b, i) => (
          <div key={i}>
            <Ln>{b}</Ln>
            <Gap />
          </div>
        ))}
        <Hd>Quick facts</Hd>
        <Rows rows={profile.facts.map((x) => [<span key="l" className="t-muted">{x.label}</span>, <span key="v"><span className="t-ok">{x.value}</span> <Muted>{x.sub}</Muted></span>])} />
        <Gap />
        <Hd>Now</Hd>
        {profile.now.map((n) => (
          <Ln key={n}>› {n}</Ln>
        ))}
        <Gap />
        <Ln>
          Next: <Cmd run="experience" /> · <Cmd run="projects" /> · <Cmd run="skills" /> · <Cmd run="contact" />
        </Ln>
        <Gap />
      </>
    ),
  },
  {
    name: "whoami",
    group: "portfolio",
    desc: "Short answer (-p for the philosophical one)",
    usage: "whoami [-p]",
    run: (args) => {
      if (args.includes("-p")) {
        const lines = [
          ["In the kaleidoscope of existence,", "I am but a reflection questioning the enigma - "],
          ["Amidst cosmic whispers,", "I navigate the maze of self-discovery,", "echoing the eternal refrain - "],
          ["As stardust contemplating its journey,", "I ponder the cosmic query,", "silently asking - "],
        ];
        const pick = lines[Math.floor(Math.random() * lines.length)];
        return (
          <>
            <Gap />
            {pick.map((l, i) => (
              <Ln key={i}>
                {l}
                {i === pick.length - 1 && <span className="t-cmd">who am I?</span>}
              </Ln>
            ))}
            <Gap />
          </>
        );
      }
      return (
        <>
          <Ln>
            <span className="t-user">visitor</span> - a guest of {profile.name}&apos;s portfolio. {profile.tagline}
          </Ln>
          <Ln>
            <Muted>Run </Muted>
            <Cmd run="about" />
            <Muted> to learn about the host, or </Muted>
            <Cmd run="whoami -p" />
            <Muted> for the existential edition.</Muted>
          </Ln>
        </>
      );
    },
  },
  {
    name: "experience",
    group: "portfolio",
    desc: "Internships, research & roles",
    aliases: ["exp", "work"],
    run: () => (
      <>
        <Gap />
        <div className="t-timeline">
          {experience.map((e) => (
            <div key={e.slug} className="t-tl-item">
              <span className="t-tl-dot" aria-hidden="true">●</span>
              <div>
                <p className="ln">
                  <span className="t-accent" style={{ fontWeight: 700 }}>{e.role}</span> <span className="t-muted">@</span> <span className="t-host">{e.org}</span>
                </p>
                <p className="ln t-muted">{e.period} · {e.place}</p>
                {e.points.map((pt, i) => (
                  <p key={i} className="ln">
                    <span className="t-muted">› </span>
                    {pt}
                  </p>
                ))}
                <p className="ln" style={{ marginTop: "0.25rem" }}>{e.stack.map((x) => <Tag key={x}>{x}</Tag>)}</p>
              </div>
            </div>
          ))}
        </div>
        <Gap />
        <Ln>
          <Muted>Also: </Muted>
          <Cmd run="certs" /> · <Cmd run="education" /> · <Cmd run="contact" />
        </Ln>
        <Gap />
      </>
    ),
  },
  {
    name: "education",
    group: "portfolio",
    desc: "Degrees & coursework",
    aliases: ["edu"],
    run: () => (
      <>
        <Gap />
        {education.map((e) => (
          <div key={e.degree}>
            <Hd>{e.degree}</Hd>
            <Ln>
              {e.school} <Muted>· {e.period} ·</Muted> <span className="t-ok">{e.grade}</span>
            </Ln>
            <Ln>
              <Muted>{e.note}</Muted>
            </Ln>
            <Ln>{e.courses.map((c) => <Tag key={c}>{c}</Tag>)}</Ln>
            <Gap />
          </div>
        ))}
      </>
    ),
  },
  {
    name: "skills",
    group: "portfolio",
    desc: "Languages, ML stack, web & tools",
    run: () => (
      <>
        <Gap />
        {skills.map((s) => (
          <div key={s.group}>
            <Hd>{s.group}</Hd>
            <Ln>{s.items.map((i) => <Tag key={i}>{i}</Tag>)}</Ln>
            <Gap />
          </div>
        ))}
      </>
    ),
  },
  {
    name: "projects",
    group: "portfolio",
    desc: "Everything I've built",
    aliases: ["ls-projects"],
    run: () => (
      <>
        <Gap />
        <div className="t-list">
          {projects.map((p) => (
            <div key={p.slug} className="t-list-row">
              <span className={`t-badge ${catClass(p.category)}`}>{p.category}</span>
              <span>
                <Cmd run={`project ${p.slug}`}>{p.name}</Cmd>
                <span className="t-muted"> · {p.tagline}</span>
              </span>
            </div>
          ))}
        </div>
        <Gap />
        <Ln>
          {projects.length} projects · click a name, or run <span className="t-cmd">project &lt;name&gt;</span> for details.
        </Ln>
        <Gap />
      </>
    ),
  },
  {
    name: "project",
    group: "portfolio",
    desc: "Details on one project",
    usage: "project <name>",
    run: (args) => {
      if (!args[0]) return <Ln>Usage: project &lt;name&gt; · try <Cmd run="projects" /></Ln>;
      const p = findProject(args.join(" "));
      if (!p) return <Ln><span className="t-err">No such project:</span> {args.join(" ")}. Try <Cmd run="projects" />.</Ln>;
      return <ProjectCard slug={p.slug} />;
    },
  },
  {
    name: "certs",
    group: "portfolio",
    desc: "Certificates & courses",
    aliases: ["certificates", "certifications"],
    run: () => (
      <>
        <Gap />
        <Rows
          rows={certs.map((c) => [
            <span key="s" className="t-ok">{c.score ?? "✓"}</span>,
            <span key="t">
              {c.title} <Muted>- {c.issuer}, {c.when}</Muted>
            </span>,
          ])}
        />
        <Gap />
      </>
    ),
  },
  {
    name: "achievements",
    group: "portfolio",
    desc: "Rankings & highlights",
    aliases: ["awards"],
    run: () => (
      <>
        <Gap />
        {achievements.map((a) => (
          <div key={a.title}>
            <Ln>
              <span className="t-accent">★</span> {a.title}
            </Ln>
            <Ln>
              <Muted>{"   "}{a.detail}</Muted>
            </Ln>
          </div>
        ))}
        <Gap />
      </>
    ),
  },
  {
    name: "contact",
    group: "portfolio",
    desc: "Get in touch",
    aliases: ["socials", "links"],
    run: () => (
      <>
        <Gap />
        <Rows
          rows={[
            ["✉ Email", <Ext key="e" href={profile.social.email.href}>{profile.email}</Ext>],
            ["⌥ GitHub", <Ext key="g" href={profile.social.github.href}>github.com/{profile.social.github.handle}</Ext>],
            ["in LinkedIn", <Ext key="l" href={profile.social.linkedin.href}>linkedin.com/in/{profile.social.linkedin.handle}</Ext>],
          ]}
        />
        <Gap />
      </>
    ),
  },
  {
    name: "resume",
    group: "portfolio",
    desc: "Download my CV (PDF)",
    aliases: ["cv"],
    run: () => {
      const cv = profile.resume;
      if (!cv) return <Ln>No CV is published yet. Try <Cmd run="linkedin" /> or <Cmd run="contact" />.</Ln>;
      setTimeout(() => openUrl(cv), 300);
      return (
        <Ln>
          Opening <Ext href={cv}>{cv.split("/").pop()}</Ext> ...
        </Ln>
      );
    },
  },
  { name: "github", group: "portfolio", desc: "Open my GitHub", run: () => { setTimeout(() => openUrl(profile.social.github.href), 300); return <Ln>Redirecting to github.com ...</Ln>; } },
  { name: "linkedin", group: "portfolio", desc: "Open my LinkedIn", run: () => { setTimeout(() => openUrl(profile.social.linkedin.href), 300); return <Ln>Redirecting to linkedin.com ...</Ln>; } },
  {
    name: "email",
    group: "portfolio",
    desc: "Write me an email",
    aliases: ["mail"],
    run: () => {
      setTimeout(() => { window.location.href = profile.social.email.href; }, 300);
      return <Ln>Opening your mail client for <Ext href={profile.social.email.href}>{profile.email}</Ext> ...</Ln>;
    },
  },
  {
    name: "repo",
    group: "portfolio",
    desc: "Source of this website",
    aliases: ["source"],
    run: () => {
      setTimeout(() => openUrl(profile.social.github.href), 300);
      return <Ln>Redirecting to github.com ...</Ln>;
    },
  },

  /* ----------------------------- files */
  {
    name: "ls",
    group: "files",
    desc: "List files (-a shows hidden)",
    usage: "ls [-a] [dir]",
    run: (args, ctx) => {
      const all = args.includes("-a") || args.includes("-la") || args.includes("-al");
      const target = args.find((a) => !a.startsWith("-")) ?? "";
      const segs = resolvePath(ctx.cwd, target);
      const node = getNode(fsRoot, segs);
      if (!node) return <Ln><span className="t-err">ls: cannot access &apos;{target}&apos;: No such file or directory</span></Ln>;
      if (node.t === "f") return <Ln>{segs[segs.length - 1]}</Ln>;
      const prefix = segs.length ? `${segs.join("/")}/` : "";
      const names = Object.entries(node.kids).filter(([, n]) => all || !n.hidden).sort(([a, x], [b, y]) => (x.t === y.t ? a.localeCompare(b) : x.t === "d" ? -1 : 1));
      return (
        <Ln>
          {names.map(([n, k]) => (
            <span key={n} style={{ marginRight: "2ch" }}>
              <Cmd run={k.t === "d" ? `cd ${prefix}${n}` : `cat ${prefix}${n}`}>
                <span className={k.t === "d" ? "t-host" : ""}>{k.t === "d" ? `${n}/` : n}</span>
              </Cmd>
            </span>
          ))}
        </Ln>
      );
    },
  },
  {
    name: "cd",
    group: "files",
    desc: "Change directory",
    usage: "cd <dir>",
    run: (args, ctx) => {
      const segs = resolvePath(ctx.cwd, args[0] ?? "");
      const node = getNode(fsRoot, segs);
      if (!node) return <Ln><span className="t-err">cd: {args[0]}: No such file or directory</span></Ln>;
      if (node.t === "f") return <Ln><span className="t-err">cd: {args[0]}: Not a directory</span></Ln>;
      ctx.setCwd(toCwd(segs));
    },
  },
  { name: "pwd", group: "files", desc: "Print working directory", run: (_a, ctx) => <Ln>/home/visitor{ctx.cwd === "~" ? "" : ctx.cwd.slice(1)}</Ln> },
  {
    name: "cat",
    group: "files",
    desc: "Read a file",
    usage: "cat <file>",
    run: (args, ctx) => {
      if (!args[0]) return <Ln>Usage: cat &lt;file&gt; · try <Cmd run="ls" /></Ln>;
      const node = getNode(fsRoot, resolvePath(ctx.cwd, args[0]));
      if (!node) return <Ln><span className="t-err">cat: {args[0]}: No such file or directory</span></Ln>;
      if (node.t === "d") return <Ln><span className="t-err">cat: {args[0]}: Is a directory</span></Ln>;
      return (
        <>
          {node.text.split("\n").map((l, i) => (
            <Ln key={i} cls={l.startsWith("#") ? "t-accent" : ""}>{l}</Ln>
          ))}
          {node.href && (
            <Ln>
              <Muted>→ </Muted>
              <Ext href={node.href}>{node.href}</Ext>
            </Ln>
          )}
        </>
      );
    },
  },
  {
    name: "open",
    group: "files",
    desc: "Open a file's link or a project",
    usage: "open <file|project>",
    run: (args, ctx) => {
      if (!args[0]) return <Ln>Usage: open &lt;file|project&gt;</Ln>;
      const node = getNode(fsRoot, resolvePath(ctx.cwd, args[0]));
      if (node?.t === "f" && node.href) {
        setTimeout(() => openUrl(node.href!), 300);
        return <Ln>Opening {node.href} ...</Ln>;
      }
      const p = findProject(args.join(" ").replace(/\.md$/, ""));
      if (p?.links[0]) {
        setTimeout(() => openUrl(p.links[0].href), 300);
        return <Ln>Opening {p.name} → {p.links[0].href}</Ln>;
      }
      if (p) return <ProjectCard slug={p.slug} />;
      return <Ln><span className="t-err">open: nothing to open for &apos;{args.join(" ")}&apos;</span></Ln>;
    },
  },
  {
    name: "tree",
    group: "files",
    desc: "Show the file tree",
    run: (_a, ctx) => {
      const lines: string[] = [];
      const walk = (n: FsNode, prefix: string) => {
        if (n.t !== "d") return;
        const entries = Object.entries(n.kids).filter(([, k]) => !k.hidden);
        entries.forEach(([name, k], i) => {
          const last = i === entries.length - 1;
          lines.push(`${prefix}${last ? "└── " : "├── "}${name}${k.t === "d" ? "/" : ""}`);
          walk(k, prefix + (last ? "    " : "│   "));
        });
      };
      const start = getNode(fsRoot, resolvePath(ctx.cwd, "")) ?? fsRoot;
      lines.push(ctx.cwd);
      walk(start, "");
      return <pre className="ln" style={{ margin: 0 }}>{lines.join("\n")}</pre>;
    },
  },

  /* ----------------------------- system */
  {
    name: "theme",
    group: "system",
    desc: "List / switch colour themes",
    usage: "theme [name|random|next]",
    aliases: ["themes"],
    run: (args, ctx) => {
      const cur = getTermTheme();
      const arg = args[0];
      if (!arg || arg === "list") {
        return (
          <>
            <Gap />
            <Rows
              rows={termThemes.map((t) => [
                <span key="sw" style={{ display: "inline-flex", gap: 2 }} aria-hidden="true">
                  {[t.bg, t.accent, t.user, t.host, t.cmd].map((c, i) => (
                    <i key={i} style={{ width: "0.9em", height: "1.1em", background: c, display: "inline-block", border: "1px solid var(--t-border)" }} />
                  ))}
                </span>,
                <span key="n">
                  <Cmd run={`theme ${t.id}`}>{t.id}</Cmd> <Muted>{t.name}{t.id === cur ? " ◀ current" : ""}</Muted>
                </span>,
              ])}
            />
            <Gap />
            <Ln>
              Try <Cmd run="theme random" /> · <Cmd run="theme next" /> · prefer the GUI? <Cmd run="gui" /> has its own themes.
            </Ln>
            <Gap />
          </>
        );
      }
      let id = arg;
      if (arg === "random") id = termThemes[Math.floor(Math.random() * termThemes.length)].id;
      if (arg === "next") id = termThemes[(termThemes.findIndex((t) => t.id === cur) + 1) % termThemes.length].id;
      if (!setTermTheme(id)) {
        const guess = suggestFor(id, []) ?? termThemes.find((t) => t.id.startsWith(id))?.id;
        return (
          <Ln>
            <span className="t-err">Unknown theme &apos;{arg}&apos;.</span> {guess ? <>Did you mean <Cmd run={`theme ${guess}`} />? </> : null}<Cmd run="theme list">theme list</Cmd>
          </Ln>
        );
      }
      ctx.mutate("term-flash");
      return <Ln>Theme set to <span className="t-accent">{termThemes.find((t) => t.id === id)!.name}</span>. Saved for next time.</Ln>;
    },
  },
  {
    name: "gui",
    group: "system",
    desc: "Switch to the neo-brutalist GUI",
    aliases: ["exit", "startx"],
    run: (_a, ctx) => {
      setTimeout(ctx.goGui, 350);
      return <Ln>Starting graphical session ...</Ln>;
    },
  },
  {
    name: "neofetch",
    group: "system",
    desc: "System info, but make it me",
    aliases: ["fetch"],
    run: (_a, ctx) => {
      const art = ["   ▄▄▄▄▄▄▄   ", " ▄█▀▀▀▀▀▀▀█▄ ", "█▌ ●     ● ▐█", "█▌  ▄▄▄▄▄  ▐█", " ▀█▄▄▄▄▄▄▄█▀ ", "  ▄█▀   ▀█▄  "];
      const info: [string, ReactNode][] = [
        ["", <span key="h"><span className="t-user">visitor</span>@<span className="t-host">suyash</span></span>],
        ["", <Muted key="u">{"─".repeat(14)}</Muted>],
        ["OS", "PortfolioOS (Next.js 16, App Router)"],
        ["Host", `${profile.name} · ${profile.location}`],
        ["Kernel", "TypeScript 5 + React 19"],
        ["Uptime", fmtUptime(Date.now() - ctx.startedAt)],
        ["Shell", "webshell-ng 2.0"],
        ["Theme", termThemes.find((t) => t.id === getTermTheme())?.name ?? "?"],
        ["GATE", "CSE 2026 · AIR 227 (834) · 2025 · AIR 1144"],
        ["CPU", "PhD @ IIT Madras · B.Tech 8.37 CGPA"],
        ["GPU", "PyTorch, fingers crossed for CUDA"],
        ["Memory", `${experience.length} roles · ${projects.length} projects · ${certs.length} certs`],
      ];
      return (
        <>
          <Gap />
          <div style={{ display: "flex", gap: "2ch", flexWrap: "wrap", alignItems: "flex-start" }}>
            <pre className="ascii" style={{ fontSize: "inherit", lineHeight: 1.15 }}>{art.join("\n")}</pre>
            <div>
              {info.map(([k, v], i) => (
                <Ln key={i}>
                  {k && <span className="t-accent">{k.padEnd(7)}</span>}
                  {v}
                </Ln>
              ))}
              <Ln>
                {termThemes.slice(0, 8).map((t) => (
                  <span key={t.id} style={{ background: t.accent, color: t.accent }}>██</span>
                ))}
              </Ln>
            </div>
          </div>
          <Gap />
        </>
      );
    },
  },
  {
    name: "history",
    group: "system",
    desc: "Commands you've run",
    run: (_a, ctx) => (
      <>
        {ctx.history.length === 0 && <Ln><Muted>(empty)</Muted></Ln>}
        {ctx.history.slice(-30).map((h, i, arr) => (
          <Ln key={i}>
            <Muted>{String(ctx.history.length - arr.length + i + 1).padStart(4)} </Muted>
            <Cmd run={h} />
          </Ln>
        ))}
      </>
    ),
  },
  { name: "clear", group: "system", desc: "Clear the screen", aliases: ["cls"], run: (_a, ctx) => ctx.clear() },
  { name: "banner", group: "system", desc: "Show the welcome banner", run: () => <Banner /> },
  { name: "date", group: "system", desc: "Current date & time", run: () => <Ln>{new Date().toString()}</Ln> },
  { name: "uptime", group: "system", desc: "How long you've been here", run: (_a, ctx) => <Ln>up {fmtUptime(Date.now() - ctx.startedAt)}, 1 visitor (you)</Ln> },
  { name: "echo", group: "system", desc: "Print text", usage: "echo <text>", run: (_a, _c, raw) => <Ln>{raw.replace(/^echo\s*/, "").replace(/^(["'])(.*)\1$/, "$2")}</Ln> },
  {
    name: "man",
    group: "system",
    desc: "Manual for a command",
    usage: "man <command>",
    run: (args) => {
      const n = args[0];
      if (!n) return <Ln>What manual page do you want? e.g. <Cmd run="man theme" /></Ln>;
      const c = commands.find((x) => x.name === n || x.aliases?.includes(n));
      if (!c) return <Ln><span className="t-err">No manual entry for {n}</span></Ln>;
      return (
        <>
          <Gap />
          <Hd>{c.name.toUpperCase()}(1)</Hd>
          <Ln>  <span className="t-accent">NAME</span>   {c.name} - {c.desc}</Ln>
          <Ln>  <span className="t-accent">USAGE</span>  {c.usage ?? c.name}</Ln>
          {c.aliases && <Ln>  <span className="t-accent">ALIAS</span>  {c.aliases.join(", ")}</Ln>}
          <Gap />
        </>
      );
    },
  },

  /* ----------------------------- fun */
  {
    name: "matrix",
    group: "fun",
    desc: "Follow the white rabbit (Esc to stop)",
    run: (_a, ctx) => {
      ctx.toggleMatrix(true);
      return <Ln><Muted>Wake up, visitor... press </Muted><span className="t-key">Esc</span><Muted> to leave the Matrix.</Muted></Ln>;
    },
  },
  {
    name: "cowsay",
    group: "fun",
    desc: "A cow with something to say",
    usage: "cowsay [text]",
    run: (args) => {
      const text = args.join(" ") || "Systems for AI. Moo.";
      const w = Math.min(text.length, 36);
      const words = text.split(" ");
      const rows: string[] = [];
      let cur = "";
      for (const wd of words) {
        if ((cur + " " + wd).trim().length > w) { rows.push(cur); cur = wd; } else cur = (cur + " " + wd).trim();
      }
      rows.push(cur);
      const width = Math.max(...rows.map((r) => r.length));
      const out = [" " + "_".repeat(width + 2), ...rows.map((r) => `< ${r.padEnd(width)} >`), " " + "‾".repeat(width + 2),
        "        \\   ^__^", "         \\  (oo)\\_______", "            (__)\\       )\\/\\", "                ||----w |", "                ||     ||"];
      return <pre className="ln" style={{ margin: 0 }}>{out.join("\n")}</pre>;
    },
  },
  { name: "fortune", group: "fun", desc: "A nerdy quote", run: () => <Ln>“{quotes[Math.floor(Math.random() * quotes.length)]}”</Ln> },
  {
    name: "hack",
    group: "fun",
    desc: "Run a (totally legal) MITM simulation",
    run: (_a, ctx) => {
      const steps = [
        "[*] enabling IP forwarding ... ok",
        "[*] arpspoof -i eth0 -t 192.168.1.23 192.168.1.1",
        "[*] poisoning ARP cache ......... done",
        "[*] wireshark capture started",
        "[!] 0 credentials found - everything was HTTPS ✓",
        "[+] Lab only. See `cat experience/cdac.md` for the real (ethical) story.",
      ];
      steps.forEach((s, i) => setTimeout(() => ctx.print(<Ln cls={s.startsWith("[!]") || s.startsWith("[+]") ? "t-ok" : ""}>{s}</Ln>), 350 * (i + 1)));
      return <Ln><span className="t-err">Initialising attack...</span></Ln>;
    },
  },
  {
    name: "hello",
    group: "fun",
    desc: "Say hi",
    aliases: ["hi", "hey"],
    run: () => <Ln>Hey there 👋 - thanks for stopping by! Run <Cmd run="contact" /> if you&apos;d like to talk.</Ln>,
  },
  {
    name: "sudo",
    group: "fun",
    desc: "Become powerful (password required)",
    usage: "sudo",
    run: (_a, ctx) => {
      if (ctx.ruined) return <Ln>no.</Ln>;
      if (ctx.sudo) return <Ln cls="t-ok">You already have root. Try <Cmd run="rm -rf src" />.</Ln>;
      ctx.askPassword();
    },
  },
  {
    name: "rm",
    group: "fun",
    desc: "Remove things. Dangerous.",
    usage: "rm -rf <dir>",
    run: (args, ctx) => {
      const flags = args.filter((a) => a.startsWith("-"));
      const target = args.find((a) => !a.startsWith("-"));
      if (!flags.length || !target) return <Ln>Usage: <span className="t-cmd">rm -rf &lt;dir&gt;</span></Ln>;
      if (!ctx.sudo) return <Ln><span className="t-err">Permission not granted.</span> <Muted>Hint: </Muted><Cmd run="sudo" /></Ln>;
      if (target === "src") {
        ctx.ruin();
        return (
          <>
            <Ln>What made you think that was a good idea?</Ln>
            <Ln><span className="t-err">Now everything is ruined.</span></Ln>
            <Ln><Muted>(type </Muted><Cmd run="reboot" /><Muted> to fix it)</Muted></Ln>
          </>
        );
      }
      return <Ln>rm: cannot remove &apos;{target}&apos;: Directory not found. Try <span className="t-cmd">src</span>.</Ln>;
    },
  },
  { name: "reboot", group: "fun", hidden: true, desc: "Restart the shell", aliases: ["undo", "restart"], run: (_a, ctx) => { ctx.reboot(); } },
];

export const allCommands = commands;
export const commandNames = commands.filter((c) => !c.hidden).flatMap((c) => [c.name, ...(c.aliases ?? [])]);

export function findCommand(name: string): Command | undefined {
  return commands.find((c) => c.name === name || c.aliases?.includes(name));
}

export function unknownCommand(name: string): ReactNode {
  const guess = suggestFor(name, commands);
  return (
    <>
      <Ln>
        <span className="t-err">command not found:</span> {name}
      </Ln>
      <Ln>
        {guess ? (
          <>
            Did you mean <Cmd run={guess} />? ·{" "}
          </>
        ) : null}
        Type <Cmd run="help" /> to get started.
      </Ln>
    </>
  );
}

export const ruinedReplies = ["maybe restarting your browser will fix this.", "nothing to see here.", "I don't want you to break the other projects.", "type 'reboot'", "no.", "What else are you trying to delete?"];
