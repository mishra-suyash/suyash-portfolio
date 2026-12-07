"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Briefcase, FolderGit2, Home, Mail, Palette, Terminal as TerminalIcon, Wrench, X } from "lucide-react";
import { getGuiTheme, setGuiTheme, storeMode } from "@/lib/prefs";
import { guiThemes } from "@/lib/themes";
import { profile } from "@/content/profile";

const NAV = [
  { id: "top", label: "Home", Icon: Home },
  { id: "experience", label: "Work", Icon: Briefcase },
  { id: "projects", label: "Projects", Icon: FolderGit2 },
  { id: "skills", label: "Skills", Icon: Wrench },
  { id: "contact", label: "Contact", Icon: Mail },
];
const DESK_LINKS = ["about", "experience", "projects", "skills", "education", "certs", "contact"];

export default function GuiShell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState("sunny");
  const [active, setActive] = useState("top");
  const bar = useRef<HTMLDivElement>(null);

  /* scroll progress + active section */
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
      bar.current?.style.setProperty("--p", String(Math.min(1, Math.max(0, p))));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    ["top", ...DESK_LINKS].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const h = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [open]);

  const pick = (id: string) => {
    setGuiTheme(id);
    setTheme(id);
  };
  const toTerminal = () => {
    storeMode("terminal");
    router.push("/terminal");
  };

  return (
    <div className="gui" id="top">
      <div ref={bar} className="nb-scroll-progress" aria-hidden="true" />
      <a href="#about" className="sr-only-focusable nb-btn" style={{ position: "fixed", top: 8, left: 8, zIndex: 100 }}>
        Skip to content
      </a>

      <header className="sticky top-0 z-50 border-b-[3px] border-n-ink bg-n-bg">
        <div className="wrap flex items-center gap-2 py-2.5 sm:gap-3">
          <a href="#top" className="nb-flat flex items-center gap-2 bg-n-1 px-2.5 py-1 font-black no-underline" aria-label={`${profile.name} - top`} style={{ color: "var(--n-ink)" }}>
            <span className="text-xl leading-none">{profile.initials}</span>
            <span className="hidden text-sm uppercase tracking-tight sm:inline">{profile.name}</span>
          </a>
          <nav className="mx-auto hidden items-center gap-1 lg:flex" aria-label="Sections">
            {DESK_LINKS.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                className={`rounded border-2 px-2.5 py-1 text-sm font-bold uppercase no-underline ${active === id ? "border-n-ink bg-n-2" : "border-transparent hover:border-n-ink"}`}
                style={{ color: "var(--n-ink)" }}
              >
                {id}
              </a>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2 lg:ml-0">
            <button type="button" className="nb-btn sm c4" onClick={() => { setTheme(getGuiTheme()); setOpen(true); }} aria-haspopup="dialog" aria-label="Choose theme">
              <Palette size={18} aria-hidden="true" />
              <span className="hidden sm:inline">Theme</span>
            </button>
            <button type="button" className="nb-btn sm c3" onClick={toTerminal} aria-label="Switch to terminal mode">
              <TerminalIcon size={18} aria-hidden="true" />
              <span>Terminal</span>
            </button>
          </div>
        </div>
      </header>

      {children}

      {/* Mobile / tablet bottom tab bar - big touch targets */}
      <nav
        className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-5 border-t-[3px] border-n-ink bg-n-card lg:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
        aria-label="Quick navigation"
      >
        {NAV.map(({ id, label, Icon }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-current={active === id ? "true" : undefined}
            className={`flex min-h-[3.5rem] flex-col items-center justify-center gap-0.5 border-r-2 border-n-ink text-[0.7rem] font-extrabold uppercase no-underline last:border-r-0 ${active === id ? "bg-n-1" : ""}`}
            style={{ color: "var(--n-ink)" }}
          >
            <Icon size={20} aria-hidden="true" />
            {label}
          </a>
        ))}
      </nav>

      {open && (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-black/50 p-4" role="dialog" aria-modal="true" aria-label="Theme picker" onClick={() => setOpen(false)}>
          <div className="nb w-full max-w-md p-4" onClick={(e) => e.stopPropagation()}>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="nb-h text-2xl">Theme</h2>
              <button type="button" className="nb-btn sm c2" onClick={() => setOpen(false)} aria-label="Close theme picker" autoFocus>
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            <ul className="grid grid-cols-2 gap-3">
              {guiThemes.map((t) => (
                <li key={t.id}>
                  <button
                    type="button"
                    onClick={() => pick(t.id)}
                    aria-pressed={theme === t.id}
                    className="nb-flat w-full p-2 text-left font-bold"
                    style={{ background: t.bg, color: t.ink, boxShadow: theme === t.id ? `4px 4px 0 ${t.ink}` : "none", outline: theme === t.id ? `3px solid ${t.ink}` : "none" }}
                  >
                    <span className="mb-1.5 flex gap-1">
                      {[t.a1, t.a2, t.a3, t.a4].map((c) => (
                        <i key={c} style={{ background: c, border: `2px solid ${t.ink}`, width: 22, height: 22, display: "block" }} />
                      ))}
                    </span>
                    {t.name}
                    {theme === t.id && " ✓"}
                  </button>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm font-medium">Saved on this device. Terminal themes live in the terminal: try <code>theme</code>.</p>
          </div>
        </div>
      )}
    </div>
  );
}
