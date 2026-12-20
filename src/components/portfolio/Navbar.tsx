import { useEffect, useState } from "react";
import { Menu, Search, X, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { navItems } from "@/data/portfolio";
import { cn } from "@/lib/utils";

function useClock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return now;
}

export function Navbar({ onOpenCommand }: { onOpenCommand: () => void }) {
  const [open, setOpen] = useState(false);
  const now = useClock();

  const stamp = now
    ? `${now.toLocaleDateString("en-US", { weekday: "long" })}, ${now.toLocaleDateString("en-GB")} · ${now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}`
    : "—";

  return (
    <header className="opening-nav sticky top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-6">
      <nav className="brut mx-auto w-full max-w-7xl rounded-3xl bg-grape px-4 py-3 sm:px-6 sm:py-4">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 lg:flex lg:justify-between">
          <a
            href="#home"
            className="display-italic min-w-0 truncate text-xl uppercase tracking-tight text-primary-foreground sm:text-2xl"
          >
            Bhumik.dev
          </a>

          <ul className="hidden items-center gap-2 lg:flex">
            {navItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className={cn(
                    "brut-sm brut-press block rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wide",
                    item.label === "CONTACT" ? "bg-bubblegum" : "bg-card",
                  )}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex shrink-0 items-center gap-2">
            <span className="brut-sm hidden items-center gap-2 rounded-full bg-lemon px-3 py-2 font-mono text-[11px] font-bold xl:flex">
              <Terminal size={14} strokeWidth={3} />
              {stamp}
            </span>
            <Button
              type="button"
              size="icon"
              variant="outline"
              aria-label="Open quick search"
              onClick={onOpenCommand}
              className="brut-sm brut-press h-11 w-11 rounded-full bg-card md:w-auto md:px-3"
            >
              <Search aria-hidden="true" strokeWidth={3} />
              <span className="hidden text-xs font-extrabold uppercase md:inline">Search</span>
              <kbd className="hidden rounded border border-border px-1.5 py-0.5 font-mono text-[10px] font-bold lg:inline">
                ⌘ K
              </kbd>
            </Button>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="brut-sm brut-press grid h-11 w-11 shrink-0 place-items-center rounded-full bg-card lg:hidden"
            >
              {open ? <X strokeWidth={3} /> : <Menu strokeWidth={3} />}
            </button>
          </div>
        </div>

        {open ? (
          <ul className="mt-4 grid gap-2 lg:hidden">
            {navItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "brut-sm block rounded-full px-4 py-3 text-center text-sm font-bold uppercase",
                    item.label === "CONTACT" ? "bg-bubblegum" : "bg-card",
                  )}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="brut-sm rounded-full bg-lemon px-4 py-3 text-center font-mono text-xs font-bold">
              {stamp}
            </li>
          </ul>
        ) : null}
      </nav>
    </header>
  );
}
