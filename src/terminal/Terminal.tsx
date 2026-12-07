"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { storeMode } from "@/lib/prefs";
import { termThemes } from "@/lib/themes";
import { projects } from "@/content/profile";
import { Banner, SUDO_PASSWORD, allCommands, commandNames, findCommand, fsRoot, ruinedReplies, unknownCommand, type Ctx } from "./commands";
import { getNode, resolvePath } from "./fs";
import Matrix from "./Matrix";
import { Cmd, ExecContext, Gap, Ln, Prompt } from "./ui";

type Block = { id: number; node: ReactNode };

const HISTORY_KEY = "ps-history";
const CHIPS = ["help", "about", "experience", "projects", "skills", "certs", "contact", "theme"];

/** Mirror of state kept in a ref so long-lived callbacks (timeouts, clicks) never go stale. */
function useStateRef<T>(init: T) {
  const [v, setV] = useState(init);
  const ref = useRef(init);
  const set = useCallback((n: T) => {
    ref.current = n;
    setV(n);
  }, []);
  return [v, set, ref] as const;
}

const parseArgs = (line: string) => (line.match(/"[^"]*"|'[^']*'|\S+/g) ?? []).map((t) => t.replace(/^(["'])(.*)\1$/, "$2"));

function commonPrefix(list: string[]) {
  if (!list.length) return "";
  let p = list[0];
  for (const s of list) while (!s.startsWith(p)) p = p.slice(0, -1);
  return p;
}

export default function Terminal() {
  const router = useRouter();
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [input, setInput] = useState("");
  const [cwd, setCwd, cwdRef] = useStateRef("~");
  const [, setSudo, sudoRef] = useStateRef(false);
  const [ruined, setRuined, ruinedRef] = useStateRef(false);
  const [matrix, setMatrix] = useState(false);
  const [pwMode, setPwMode] = useStateRef(false);
  const [suggest, setSuggest] = useState<string[]>([]);
  const [fx, setFx] = useState("");

  const idRef = useRef(0);
  const booted = useRef(false);
  const mounted = useRef(true);
  const startedAt = useRef(0);
  const history = useRef<string[]>([]);
  const histIdx = useRef(0);
  const draft = useRef("");
  const pwTries = useRef(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const print = useCallback((node: ReactNode) => {
    if (!mounted.current) return;
    setBlocks((b) => [...b, { id: idRef.current++, node }]);
  }, []);

  const goGui = useCallback(() => {
    storeMode("gui");
    router.push("/gui");
  }, [router]);

  const execRef = useRef<(line: string, echo?: boolean) => void>(() => {});

  const buildCtx = useCallback(
    (): Ctx => ({
      exec: (l) => execRef.current(l),
      print,
      clear: () => setBlocks([]),
      cwd: cwdRef.current,
      setCwd,
      history: history.current,
      sudo: sudoRef.current,
      ruined: ruinedRef.current,
      askPassword: () => {
        pwTries.current = 0;
        setPwMode(true);
        setInput("");
        setTimeout(() => inputRef.current?.focus(), 50);
      },
      ruin: () => {
        setRuined(true);
        setFx("term-glitch");
        setTimeout(() => setFx(""), 1900);
      },
      reboot: () => {
        if (!ruinedRef.current) return print(<Ln>Nothing is broken. Yet.</Ln>);
        setRuined(false);
        setSudo(false);
        setFx("term-flash");
        print(<Ln cls="t-ok">Rebooting ... restored from git. Please don&apos;t do that again.</Ln>);
      },
      goGui,
      toggleMatrix: (on) => setMatrix((m) => on ?? !m),
      startedAt: startedAt.current,
      mutate: (cls) => {
        setFx(cls);
        setTimeout(() => setFx(""), 600);
      },
    }),
    [print, goGui, cwdRef, setCwd, sudoRef, ruinedRef, setPwMode, setRuined, setSudo],
  );

  const exec = useCallback(
    (line: string, echo = true) => {
      const trimmed = line.trim();
      if (echo) {
        print(
          <p className="ln">
            <Prompt cwd={cwdRef.current} /> <span className="t-input">{line}</span>
          </p>,
        );
      }
      if (!trimmed) return;
      if (echo) {
        const h = history.current;
        if (h[h.length - 1] !== trimmed) h.push(trimmed);
        history.current = h.slice(-100);
        try {
          localStorage.setItem(HISTORY_KEY, JSON.stringify(history.current));
        } catch {
          /* ignore */
        }
      }
      histIdx.current = history.current.length;
      setSuggest([]);

      const args = parseArgs(trimmed);
      const name = args[0].toLowerCase();
      const rest = args.slice(1);

      if (ruinedRef.current && !["reboot", "undo", "restart", "clear", "cls"].includes(name) && !(name === "git" && rest[0] === "checkout")) {
        print(<Ln>{ruinedReplies[Math.floor(Math.random() * ruinedReplies.length)]}</Ln>);
        return;
      }
      if (name === "git" && rest[0] === "checkout" && ruinedRef.current) return buildCtx().reboot();

      const cmd = findCommand(name);
      if (!cmd) return print(unknownCommand(name));
      let out: ReactNode | void;
      try {
        out = cmd.run(rest, buildCtx(), trimmed);
      } catch (e) {
        out = <Ln cls="t-err">{cmd.name}: {String(e)}</Ln>;
      }
      if (out) print(out);
    },
    [print, buildCtx, cwdRef, ruinedRef],
  );

  useEffect(() => {
    execRef.current = exec;
  }, [exec]);

  /* boot */
  useEffect(() => {
    mounted.current = true;
    startedAt.current = Date.now();
    if (booted.current) return;
    booted.current = true;
    try {
      history.current = JSON.parse(localStorage.getItem(HISTORY_KEY) ?? "[]");
    } catch {
      history.current = [];
    }
    histIdx.current = history.current.length;
    print(<Banner />);
    if (!window.matchMedia("(pointer: coarse)").matches) inputRef.current?.focus();
    return () => {
      mounted.current = false;
    };
  }, [print]);

  /* stick to bottom */
  useEffect(() => {
    const el = scrollRef.current;
    if (el) requestAnimationFrame(() => (el.scrollTop = el.scrollHeight));
  }, [blocks, suggest, pwMode]);

  /* ---------------------------------------------------------- completion */
  const complete = () => {
    const val = input;
    const endsSpace = /\s$/.test(val);
    const toks = val.trimStart().split(/\s+/);
    const typing = endsSpace ? "" : (toks[toks.length - 1] ?? "");
    const head = endsSpace ? toks.filter(Boolean) : toks.slice(0, -1);
    let cands: string[] = [];

    if (head.length === 0) {
      cands = commandNames.filter((n) => n.startsWith(typing));
    } else {
      const c = head[0].toLowerCase();
      if (["cd", "ls", "cat", "open", "tree"].includes(c)) {
        const slash = typing.lastIndexOf("/");
        const dirPart = slash >= 0 ? typing.slice(0, slash + 1) : "";
        const namePart = slash >= 0 ? typing.slice(slash + 1) : typing;
        const node = getNode(fsRoot, resolvePath(cwdRef.current, dirPart));
        if (node?.t === "d")
          cands = Object.entries(node.kids)
            .filter(([n, k]) => n.startsWith(namePart) && (namePart.startsWith(".") || !k.hidden) && (c !== "cd" || k.t === "d"))
            .map(([n, k]) => dirPart + n + (k.t === "d" ? "/" : ""));
        if (c === "open") cands.push(...projects.map((p) => p.slug).filter((s) => s.startsWith(typing)));
      } else if (c === "theme") cands = [...termThemes.map((t) => t.id), "list", "random", "next"].filter((n) => n.startsWith(typing));
      else if (c === "project") cands = projects.map((p) => p.slug).filter((s) => s.startsWith(typing));
      else if (c === "man") cands = commandNames.filter((n) => n.startsWith(typing));
    }
    if (!cands.length) return;
    const prefix = head.length ? head.join(" ") + " " : "";
    if (cands.length === 1) {
      setInput(prefix + cands[0] + (cands[0].endsWith("/") ? "" : " "));
      setSuggest([]);
    } else {
      const cp = commonPrefix(cands);
      if (cp.length > typing.length) setInput(prefix + cp);
      setSuggest(cands.slice(0, 40));
    }
  };

  const applySuggest = (s: string) => {
    const toks = input.trimStart().split(/\s+/);
    const base = /\s$/.test(input) ? toks.filter(Boolean) : toks.slice(0, -1);
    setInput([...base, s].join(" ") + (s.endsWith("/") ? "" : " "));
    setSuggest([]);
    inputRef.current?.focus();
  };

  /* ---------------------------------------------------------- keys */
  const submit = () => {
    if (pwMode) {
      const ok = input === SUDO_PASSWORD;
      setInput("");
      if (ok) {
        setPwMode(false);
        setSudo(true);
        print(
          <>
            <Ln>
              <span className="t-ok">PERMISSION GRANTED.</span> Try <Cmd run="rm -rf src" />
            </Ln>
          </>,
        );
      } else if (++pwTries.current >= 3) {
        setPwMode(false);
        print(
          <>
            <Ln cls="t-err">INCORRECT PASSWORD.</Ln>
            <Ln cls="t-err">PERMISSION NOT GRANTED.</Ln>
            <Ln>
              <span className="t-muted">Hint: it&apos;s a 4-digit number from my GATE result - see </span>
              <Cmd run="neofetch" />
            </Ln>
          </>,
        );
      } else {
        print(<Ln cls="t-err">Sorry, try again. ({pwTries.current}/3)</Ln>);
      }
      return;
    }
    const v = input;
    setInput("");
    exec(v);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (matrix && (e.key === "Escape" || (e.ctrlKey && e.key === "c"))) {
      setMatrix(false);
      e.preventDefault();
      return;
    }
    if (e.ctrlKey && e.key.toLowerCase() === "l") {
      e.preventDefault();
      setBlocks([]);
      return;
    }
    if (e.ctrlKey && e.key.toLowerCase() === "c") {
      e.preventDefault();
      if (pwMode) {
        setPwMode(false);
        print(<Ln cls="t-muted">^C</Ln>);
      } else if (input) {
        print(
          <p className="ln">
            <Prompt cwd={cwd} /> <span className="t-input">{input}</span>
            <span className="t-muted">^C</span>
          </p>,
        );
      }
      setInput("");
      return;
    }
    if (e.ctrlKey && e.key.toLowerCase() === "u") {
      e.preventDefault();
      setInput("");
      return;
    }
    switch (e.key) {
      case "Enter":
        e.preventDefault();
        submit();
        break;
      case "Escape":
        setInput("");
        setSuggest([]);
        break;
      case "Tab":
        e.preventDefault();
        if (!pwMode) complete();
        break;
      case "ArrowUp":
        e.preventDefault();
        if (pwMode) break;
        if (histIdx.current === history.current.length) draft.current = input;
        if (histIdx.current > 0) {
          histIdx.current -= 1;
          setInput(history.current[histIdx.current]);
        }
        break;
      case "ArrowDown":
        e.preventDefault();
        if (pwMode) break;
        if (histIdx.current < history.current.length) {
          histIdx.current += 1;
          setInput(histIdx.current === history.current.length ? draft.current : history.current[histIdx.current]);
        }
        break;
    }
  };

  const focusInput = () => {
    if (window.getSelection()?.toString()) return;
    if (window.matchMedia("(pointer: fine)").matches) inputRef.current?.focus();
  };

  return (
    <ExecContext.Provider value={(c) => execRef.current(c)}>
      <main className={`term-root ${ruined ? "ruined" : ""} ${fx}`} aria-label="Terminal portfolio">
        <div className="term-tools">
          <button type="button" onClick={() => exec("theme next")} aria-label="Next colour theme">
            theme
          </button>
          <button type="button" onClick={goGui} aria-label="Switch to GUI mode">
            gui
          </button>
        </div>
        <div className="term-frame" onClick={focusInput}>
          <div className="term-scroll" ref={scrollRef} role="log" aria-live="polite">
            <div className="term-inner">
              {blocks.map((b) => (
                <div key={b.id} className="term-out">
                  {b.node}
                </div>
              ))}

              {suggest.length > 0 && (
                <div className="term-suggest" role="listbox" aria-label="Completions">
                  {suggest.map((s) => (
                    <button key={s} type="button" onClick={() => applySuggest(s)}>
                      {s}
                    </button>
                  ))}
                </div>
              )}

              <form
                className="term-promptline"
                onSubmit={(e) => {
                  e.preventDefault();
                  submit();
                }}
              >
                {pwMode ? <span className="prompt t-muted">Password:</span> : <Prompt cwd={cwd} />}
                <input
                  ref={inputRef}
                  className="term-input"
                  value={input}
                  onChange={(e) => {
                    setInput(e.target.value);
                    setSuggest([]);
                  }}
                  onKeyDown={onKeyDown}
                  type={pwMode ? "password" : "text"}
                  autoCapitalize="off"
                  autoCorrect="off"
                  autoComplete="off"
                  spellCheck={false}
                  enterKeyHint="go"
                  inputMode="text"
                  aria-label={pwMode ? "Password" : "Terminal command"}
                />
              </form>
            </div>
          </div>

          {matrix && <Matrix onStop={() => setMatrix(false)} />}

          <nav className="term-chips" aria-label="Quick commands">
            {CHIPS.map((c) => (
              <button key={c} type="button" className="term-chip" onClick={() => exec(c)}>
                {c}
              </button>
            ))}
            <button type="button" className="term-chip primary" onClick={goGui}>
              gui
            </button>
          </nav>
        </div>
        <span className="sr-only">
          <Gap />
          {allCommands.length} commands available. Use the help command.
        </span>
      </main>
    </ExecContext.Provider>
  );
}
