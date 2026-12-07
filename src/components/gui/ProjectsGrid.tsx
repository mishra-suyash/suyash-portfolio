"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Star } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { projects, type Project } from "@/content/profile";

const CATS = ["All", "AI/ML", "Web", "Systems", "Security"] as const;
const COLORS = ["bg-n-1", "bg-n-2", "bg-n-3", "bg-n-4"];

export default function ProjectsGrid() {
  const [cat, setCat] = useState<(typeof CATS)[number]>("All");
  const list = useMemo<Project[]>(
    () => projects.filter((p) => cat === "All" || p.category === cat).sort((a, b) => Number(!!b.featured) - Number(!!a.featured)),
    [cat],
  );

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {CATS.map((c) => (
          <button key={c} type="button" onClick={() => setCat(c)} aria-pressed={cat === c} className={`nb-btn sm ${cat === c ? "" : "plain"}`}>
            {c}
            <span className="nb-chip">{c === "All" ? projects.length : projects.filter((p) => p.category === c).length}</span>
          </button>
        ))}
      </div>
      <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {list.map((p, i) => (
          <li key={p.slug} className="flex">
            <article className="nb nb-card-hover flex w-full flex-col">
              <div className={`${COLORS[i % 4]} flex items-center justify-between border-b-[3px] border-n-ink px-4 py-2`}>
                <span className="text-xs font-extrabold uppercase tracking-wide">
                  {p.category} · {p.year}
                </span>
                {p.featured && (
                  <span className="flex items-center gap-1 text-xs font-extrabold uppercase">
                    <Star size={14} fill="currentColor" aria-hidden="true" /> Featured
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col gap-3 p-4">
                <h3 className="text-xl font-black leading-tight">{p.name}</h3>
                <p className="font-bold opacity-80">{p.tagline}</p>
                <p className="text-[0.95rem] leading-relaxed">{p.description}</p>
                <ul className="mt-auto flex flex-wrap gap-1.5 pt-1" aria-label="Tech stack">
                  {p.tags.map((t) => (
                    <li key={t} className="nb-chip">
                      {t}
                    </li>
                  ))}
                </ul>
                {p.links.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {p.links.map((l) => (
                      <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={`nb-btn sm ${l.label === "Live" ? "c3" : "plain"}`}>
                        {l.label === "Live" ? <ArrowUpRight size={16} aria-hidden="true" /> : <GithubIcon size={16} />}
                        {l.label}
                        <span className="sr-only"> - {p.name}</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
