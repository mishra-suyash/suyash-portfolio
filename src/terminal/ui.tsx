"use client";

import { createContext, useContext, type ReactNode } from "react";

export const ExecContext = createContext<(cmd: string) => void>(() => {});

/** A command the visitor can click/tap instead of typing. */
export function Cmd({ run, children }: { run: string; children?: ReactNode }) {
  const exec = useContext(ExecContext);
  return (
    <button type="button" className="t-cmd" onClick={() => exec(run)} aria-label={`Run command ${run}`}>
      {children ?? run}
    </button>
  );
}

export function Ext({ href, children }: { href: string; children?: ReactNode }) {
  const external = /^https?:/.test(href);
  return (
    <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children ?? href}
    </a>
  );
}

export const Ln = ({ children, cls }: { children?: ReactNode; cls?: string }) => <p className={`ln ${cls ?? ""}`}>{children ?? " "}</p>;
export const Gap = () => <p className="ln">&nbsp;</p>;
export const Muted = ({ children }: { children: ReactNode }) => <span className="t-muted">{children}</span>;
export const Hd = ({ children }: { children: ReactNode }) => <p className="ln t-accent" style={{ fontWeight: 700 }}>{children}</p>;
export const Tag = ({ children }: { children: ReactNode }) => <span className="t-tag">{children}</span>;

export function Prompt({ cwd, user = "visitor", host = "suyash" }: { cwd: string; user?: string; host?: string }) {
  return (
    <span className="prompt">
      <span className="t-user">{user}</span>
      <span className="t-muted">@</span>
      <span className="t-host">{host}</span>
      <span className="t-muted">:</span>
      <span className="t-accent">{cwd}</span>
      <span className="t-muted">$</span>
    </span>
  );
}

/** Bordered card with a title badge, used for project / experience detail. */
export function Box({ title, badge, children }: { title?: ReactNode; badge?: ReactNode; children: ReactNode }) {
  return (
    <div className="t-box">
      {(title || badge) && (
        <div className="t-box-head">
          {title && <span className="t-box-title">{title}</span>}
          {badge}
        </div>
      )}
      {children}
    </div>
  );
}

export const catClass = (c: string) => (c === "AI/ML" ? "cmd" : c === "Web" ? "host" : c === "Systems" ? "accent" : "err");

/** Horizontal meter like [########--] */
export function Meter({ value, max = 10 }: { value: number; max?: number }) {
  const full = Math.round((value / 100) * max);
  return (
    <span className="t-bar" aria-hidden="true">
      <span className="t-ok">{"█".repeat(full)}</span>
      <span className="t-muted">{"░".repeat(max - full)}</span>
    </span>
  );
}
