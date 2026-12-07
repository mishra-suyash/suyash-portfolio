"use client";

import { profile } from "@/content/profile";
import { Cmd } from "./ui";

export const Banner = () => (
  <section className="t-welcome" aria-label="Welcome">
    <p className="ln">
      <span className="t-accent" style={{ fontWeight: 700 }}>{profile.name}</span> <span className="t-muted">- portfolio shell v2.0</span>
    </p>
    <p className="ln t-muted">{profile.title}</p>
    <p className="ln">&nbsp;</p>
    <p className="ln">{profile.tagline}</p>
    <p className="ln">
      Type <Cmd run="help" /> for commands. Try <Cmd run="about" />, <Cmd run="experience" />, <Cmd run="projects" />, <Cmd run="theme" /> or <Cmd run="gui" /> for the GUI.
    </p>
    <p className="ln t-muted">Tab completes · ↑/↓ history · Ctrl+L clears · every highlighted command is clickable</p>
    <p className="ln">&nbsp;</p>
  </section>
);
