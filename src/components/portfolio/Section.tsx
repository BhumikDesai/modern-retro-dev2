import type { ReactNode } from "react";
import type { Accent } from "@/data/portfolio";
import { accentBg } from "./accents";
import { useReveal } from "@/hooks/use-reveal";
import { cn } from "@/lib/utils";

export function Section({
  id,
  title,
  subtitle,
  bg,
  pill,
  children,
}: {
  id: string;
  title: string;
  subtitle?: string;
  bg: Accent | "paper";
  pill: Accent;
  children: ReactNode;
}) {
  const { ref, props } = useReveal<HTMLElement>();

  return (
    <section
      id={id}
      ref={ref}
      {...props}
      className={cn(
        "reveal brut mx-auto w-full max-w-7xl rounded-4xl p-5 sm:p-8 lg:p-12",
        bg === "paper" ? "bg-card" : accentBg[bg],
      )}
    >
      <div className="flex flex-col items-center text-center">
        <h2
          className={cn(
            "brut display-italic rounded-full px-6 py-3 text-2xl uppercase sm:px-10 sm:text-4xl",
            accentBg[pill],
          )}
        >
          {title}
        </h2>
        {subtitle ? (
          <p className="mt-5 max-w-2xl text-sm font-semibold sm:text-base">{subtitle}</p>
        ) : null}
      </div>
      <div className="mt-8 sm:mt-12">{children}</div>
    </section>
  );
}
