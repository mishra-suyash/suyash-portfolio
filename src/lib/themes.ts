/** Theme definitions. CSS is generated from this at build time (see ThemeStyles). */

export type TermTheme = {
  id: string;
  name: string;
  dark: boolean;
  bg: string;
  fg: string;
  muted: string;
  accent: string; // banner / keys
  user: string;
  host: string;
  input: string;
  link: string;
  cmd: string;
  border: string;
  ok: string;
  err: string;
};

export const termThemes: TermTheme[] = [
  { id: "aurora", name: "Aurora", dark: true, bg: "#0B1020", fg: "#E2E8F5", muted: "#6B7A99", accent: "#FFB454", user: "#FF8AD8", host: "#5CE1E6", input: "#9EF0B8", link: "#7AA2FF", cmd: "#C4A7FF", border: "#26304D", ok: "#5CF2A0", err: "#FF6B8A" },
  { id: "rose-pine", name: "Rosé Pine", dark: true, bg: "#191724", fg: "#E0DEF4", muted: "#6E6A86", accent: "#F6C177", user: "#EBBCBA", host: "#9CCFD8", input: "#F6C177", link: "#C4A7E7", cmd: "#EB6F92", border: "#2A2740", ok: "#9CCFD8", err: "#EB6F92" },
  { id: "everforest", name: "Everforest", dark: true, bg: "#2D353B", fg: "#D3C6AA", muted: "#859289", accent: "#E69875", user: "#D699B6", host: "#83C092", input: "#A7C080", link: "#7FBBB3", cmd: "#DBBC7F", border: "#475258", ok: "#A7C080", err: "#E67E80" },
  { id: "webshell", name: "WebShell", dark: true, bg: "#0C0623", fg: "#F8DDE5", muted: "#A5A7A7", accent: "#FF9951", user: "#FE6BC9", host: "#70FDFF", input: "#FF7685", link: "#B6AAEE", cmd: "#FD9BDB", border: "#FFADE2", ok: "#7CFFB2", err: "#FF6B81" },
  { id: "dracula", name: "Dracula", dark: true, bg: "#282A36", fg: "#F8F8F2", muted: "#6272A4", accent: "#FFB86C", user: "#FF79C6", host: "#8BE9FD", input: "#F1FA8C", link: "#BD93F9", cmd: "#50FA7B", border: "#6272A4", ok: "#50FA7B", err: "#FF5555" },
  { id: "nord", name: "Nord", dark: true, bg: "#2E3440", fg: "#D8DEE9", muted: "#7B88A1", accent: "#EBCB8B", user: "#88C0D0", host: "#81A1C1", input: "#A3BE8C", link: "#8FBCBB", cmd: "#B48EAD", border: "#4C566A", ok: "#A3BE8C", err: "#BF616A" },
  { id: "gruvbox", name: "Gruvbox", dark: true, bg: "#282828", fg: "#EBDBB2", muted: "#928374", accent: "#FE8019", user: "#FABD2F", host: "#8EC07C", input: "#B8BB26", link: "#83A598", cmd: "#D3869B", border: "#504945", ok: "#B8BB26", err: "#FB4934" },
  { id: "catppuccin", name: "Catppuccin Mocha", dark: true, bg: "#1E1E2E", fg: "#CDD6F4", muted: "#7F849C", accent: "#FAB387", user: "#F5C2E7", host: "#89DCEB", input: "#A6E3A1", link: "#B4BEFE", cmd: "#CBA6F7", border: "#45475A", ok: "#A6E3A1", err: "#F38BA8" },
  { id: "tokyo-night", name: "Tokyo Night", dark: true, bg: "#1A1B26", fg: "#C0CAF5", muted: "#565F89", accent: "#FF9E64", user: "#BB9AF7", host: "#7DCFFF", input: "#9ECE6A", link: "#7AA2F7", cmd: "#E0AF68", border: "#3B4261", ok: "#9ECE6A", err: "#F7768E" },
  { id: "monokai", name: "Monokai", dark: true, bg: "#272822", fg: "#F8F8F2", muted: "#75715E", accent: "#FD971F", user: "#F92672", host: "#66D9EF", input: "#E6DB74", link: "#AE81FF", cmd: "#A6E22E", border: "#49483E", ok: "#A6E22E", err: "#F92672" },
  { id: "solarized-dark", name: "Solarized Dark", dark: true, bg: "#002B36", fg: "#93A1A1", muted: "#586E75", accent: "#CB4B16", user: "#D33682", host: "#2AA198", input: "#B58900", link: "#268BD2", cmd: "#6C71C4", border: "#073642", ok: "#859900", err: "#DC322F" },
  { id: "solarized-light", name: "Solarized Light", dark: false, bg: "#FDF6E3", fg: "#586E75", muted: "#93A1A1", accent: "#CB4B16", user: "#D33682", host: "#2AA198", input: "#B58900", link: "#268BD2", cmd: "#6C71C4", border: "#93A1A1", ok: "#859900", err: "#DC322F" },
  { id: "paper", name: "Paper", dark: false, bg: "#FAFAF7", fg: "#24292F", muted: "#6E7781", accent: "#BC4C00", user: "#8250DF", host: "#0969DA", input: "#1A7F37", link: "#0550AE", cmd: "#CF222E", border: "#D0D7DE", ok: "#1A7F37", err: "#CF222E" },
  { id: "matrix", name: "Matrix", dark: true, bg: "#000000", fg: "#00E02B", muted: "#0B8A24", accent: "#7CFF8A", user: "#B6FFC0", host: "#00FF41", input: "#B6FFC0", link: "#5EFF7A", cmd: "#00FF41", border: "#0B8A24", ok: "#00FF41", err: "#FF3B3B" },
  { id: "cyberpunk", name: "Cyberpunk", dark: true, bg: "#0B0014", fg: "#F2E9FF", muted: "#8C6BB1", accent: "#FCEE09", user: "#FF2A6D", host: "#05D9E8", input: "#FCEE09", link: "#05D9E8", cmd: "#FF2A6D", border: "#FF2A6D", ok: "#00FF9F", err: "#FF2A6D" },
];

export type GuiTheme = {
  id: string;
  name: string;
  dark: boolean;
  bg: string;
  card: string;
  ink: string; // text + borders + shadows
  a1: string;
  a2: string;
  a3: string;
  a4: string;
};

export const guiThemes: GuiTheme[] = [
  { id: "sunny", name: "Sunny", dark: false, bg: "#FFF4C2", card: "#FFFFFF", ink: "#111111", a1: "#FFD43B", a2: "#FF6B9D", a3: "#4DD4AC", a4: "#6C8CFF" },
  { id: "mint", name: "Mint", dark: false, bg: "#D9F7EA", card: "#FFFFFF", ink: "#0B1F17", a1: "#3DDC97", a2: "#FFB347", a3: "#FF7A8A", a4: "#7BB6FF" },
  { id: "bubblegum", name: "Bubblegum", dark: false, bg: "#FFDCEB", card: "#FFFFFF", ink: "#1A0A13", a1: "#FF5C9E", a2: "#FFE066", a3: "#7ADFFF", a4: "#B69CFF" },
  { id: "sky", name: "Sky", dark: false, bg: "#D6E8FF", card: "#FFFFFF", ink: "#0A1226", a1: "#5C9DFF", a2: "#FFD43B", a3: "#FF8A7A", a4: "#6BE3B2" },
  { id: "lilac", name: "Lilac", dark: false, bg: "#E8DEFF", card: "#FFFFFF", ink: "#150B26", a1: "#A58BFF", a2: "#FFD966", a3: "#FF8FB3", a4: "#6FE3C1" },
  { id: "night", name: "Night", dark: true, bg: "#14141C", card: "#1F1F2B", ink: "#F5F5F0", a1: "#FFD43B", a2: "#FF6B9D", a3: "#4DD4AC", a4: "#7C9BFF" },
];

export const DEFAULT_TERM = "aurora";
export const DEFAULT_GUI = "sunny";
export const KEYS = { term: "ps-term-theme", gui: "ps-gui-theme", mode: "ps-mode" } as const;

/** CSS custom properties for every theme, keyed by data attributes on <html>. */
export function themeCss(): string {
  const t = termThemes
    .map(
      (x) =>
        `html[data-term="${x.id}"]{--t-bg:${x.bg};--t-fg:${x.fg};--t-muted:${x.muted};--t-accent:${x.accent};--t-user:${x.user};--t-host:${x.host};--t-input:${x.input};--t-link:${x.link};--t-cmd:${x.cmd};--t-border:${x.border};--t-ok:${x.ok};--t-err:${x.err};--t-scheme:${x.dark ? "dark" : "light"}}`,
    )
    .join("\n");
  const g = guiThemes
    .map(
      (x) =>
        `html[data-gui="${x.id}"]{--n-bg:${x.bg};--n-card:${x.card};--n-ink:${x.ink};--n-1:${x.a1};--n-2:${x.a2};--n-3:${x.a3};--n-4:${x.a4};--n-scheme:${x.dark ? "dark" : "light"}}`,
    )
    .join("\n");
  return `${t}\n${g}`;
}

/** Runs before first paint so there is no theme flash. Must be tiny and dependency-free. */
export const themeBootScript = `(function(){try{var d=document.documentElement,g=function(k){try{return localStorage.getItem(k)}catch(e){return null}};
var t=g("${KEYS.term}"),u=g("${KEYS.gui}");
var tt=${JSON.stringify(termThemes.map((x) => x.id))},gg=${JSON.stringify(guiThemes.map((x) => x.id))};
d.setAttribute("data-term",tt.indexOf(t)>-1?t:"${DEFAULT_TERM}");
d.setAttribute("data-gui",gg.indexOf(u)>-1?u:"${DEFAULT_GUI}");}catch(e){}})();`;
