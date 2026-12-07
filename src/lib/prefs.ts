"use client";

import { DEFAULT_GUI, DEFAULT_TERM, KEYS, guiThemes, termThemes } from "./themes";

export type Mode = "terminal" | "gui";

const read = (k: string): string | null => {
  try {
    return localStorage.getItem(k);
  } catch {
    return null;
  }
};
const write = (k: string, v: string) => {
  try {
    localStorage.setItem(k, v);
  } catch {
    /* private mode - ignore */
  }
};

export const getTermTheme = () => document.documentElement.getAttribute("data-term") ?? DEFAULT_TERM;
export const getGuiTheme = () => document.documentElement.getAttribute("data-gui") ?? DEFAULT_GUI;

export function setTermTheme(id: string): boolean {
  if (!termThemes.some((t) => t.id === id)) return false;
  document.documentElement.setAttribute("data-term", id);
  write(KEYS.term, id);
  return true;
}

export function setGuiTheme(id: string): boolean {
  if (!guiThemes.some((t) => t.id === id)) return false;
  document.documentElement.setAttribute("data-gui", id);
  write(KEYS.gui, id);
  return true;
}

export const getStoredMode = (): Mode | null => {
  const m = read(KEYS.mode);
  return m === "terminal" || m === "gui" ? m : null;
};
export const storeMode = (m: Mode) => write(KEYS.mode, m);

/** Touch-first or narrow screens get the GUI; everything else gets the terminal. */
export function detectMode(): Mode {
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const narrow = window.matchMedia("(max-width: 820px)").matches;
  return coarse || narrow ? "gui" : "terminal";
}

export const resolveMode = (): Mode => getStoredMode() ?? detectMode();
