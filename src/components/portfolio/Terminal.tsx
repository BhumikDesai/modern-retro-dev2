import { useEffect, useState } from "react";
import { terminalLines } from "@/data/portfolio";

/** Flat list of things to type, in order. */
const steps = terminalLines.flatMap((line, i) => [
  { line: i, kind: "cmd" as const, text: line.cmd },
  { line: i, kind: "out" as const, text: line.out },
]);

const CHAR_MS = 45;
const PAUSE_MS = 350;

/** Retro terminal with a command-line typing animation. */
export function TerminalCard() {
  const [step, setStep] = useState(0);
  const [chars, setChars] = useState(0);

  useEffect(() => {
    if (step >= steps.length) return;
    const current = steps[step]!;
    if (chars < current.text.length) {
      const t = setTimeout(() => setChars((c) => c + 1), CHAR_MS);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setStep((s) => s + 1);
      setChars(0);
    }, PAUSE_MS);
    return () => clearTimeout(t);
  }, [step, chars]);

  const typed = (lineIndex: number, kind: "cmd" | "out") => {
    const idx = steps.findIndex((s) => s.line === lineIndex && s.kind === kind);
    if (idx < step) return { text: steps[idx]!.text, active: false, started: true };
    if (idx === step)
      return { text: steps[idx]!.text.slice(0, chars), active: true, started: true };
    return { text: "", active: false, started: false };
  };

  return (
    <div className="brut overflow-hidden rounded-3xl bg-terminal">
      <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 border-b-4 border-border bg-card px-4 py-2">
        <span className="flex gap-1.5">
          <i className="brut-sm h-3 w-3 rounded-full bg-bubblegum" />
          <i className="brut-sm h-3 w-3 rounded-full bg-lemon" />
          <i className="brut-sm h-3 w-3 rounded-full bg-mint" />
        </span>
        <span className="truncate text-center font-mono text-xs font-bold">
          bhumik@portfolio:~$
        </span>
        <span className="w-8" />
      </div>
      <div className="space-y-3 p-4 font-mono text-xs leading-relaxed sm:p-6 sm:text-sm">
        {terminalLines.map((_, i) => {
          const cmd = typed(i, "cmd");
          const out = typed(i, "out");
          if (!cmd.started) return null;
          return (
            <div key={i}>
              <p className="text-terminal-foreground">
                <span className="opacity-70">$ </span>
                {cmd.text}
                {cmd.active ? <span className="animate-blink">▌</span> : null}
              </p>
              {out.started ? (
                <p className="text-primary-foreground">
                  {out.text}
                  {out.active ? <span className="animate-blink">▌</span> : null}
                </p>
              ) : null}
            </div>
          );
        })}
        {step >= steps.length ? (
          <p className="text-terminal-foreground">
            <span className="opacity-70">guest@bhumik:~$</span>{" "}
            <span className="animate-blink">▌</span>
          </p>
        ) : null}
      </div>
    </div>
  );
}
