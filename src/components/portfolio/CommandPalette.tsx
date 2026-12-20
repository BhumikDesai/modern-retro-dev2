import { useEffect } from "react";
import { useNavigate } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Github,
  Instagram,
  Linkedin,
  Mail,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { isConfiguredLink, links, navItems, projects } from "@/data/portfolio";

const socialItems: { label: string; href: string; Icon: LucideIcon }[] = [
  { label: "GitHub", href: links.github, Icon: Github },
  { label: "LinkedIn", href: links.linkedin, Icon: Linkedin },
  { label: "Instagram", href: links.instagram, Icon: Instagram },
  { label: "Email", href: `mailto:${links.email}`, Icon: Mail },
].filter(({ href }) => isConfiguredLink(href));

export function CommandPalette({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const navigate = useNavigate();

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      const isTyping =
        event.target instanceof HTMLElement &&
        (event.target.isContentEditable ||
          event.target instanceof HTMLInputElement ||
          event.target instanceof HTMLTextAreaElement);

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        onOpenChange(!open);
      } else if (event.key === "/" && !isTyping) {
        event.preventDefault();
        onOpenChange(true);
      }
    };

    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, [onOpenChange, open]);

  const close = () => onOpenChange(false);

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <div className="brut-lg max-w-xl rounded-3xl bg-card text-card-foreground">
        <div className="border-b-4 border-border px-4 pt-4">
          <div className="sr-only">
            <DialogTitle>Quick navigation</DialogTitle>
            <DialogDescription>Find portfolio sections, projects, and social links.</DialogDescription>
          </div>
          <CommandInput
            autoFocus
            placeholder="Search sections, projects, links..."
            className="font-mono text-sm"
          />
        </div>
        <CommandList className="max-h-[min(62vh,28rem)] p-2">
          <CommandEmpty className="font-mono text-xs text-muted-foreground">
            Nothing found. Try a project or skill name.
          </CommandEmpty>

          <CommandGroup heading="Jump to">
            {navItems.map((item) => (
              <CommandItem
                key={item.label}
                value={`${item.label} ${item.href}`}
                onSelect={() => {
                  close();
                  document.getElementById(item.href.slice(1))?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  });
                }}
                className="min-h-12 cursor-pointer rounded-xl px-3 py-2.5 data-[selected=true]:bg-secondary"
              >
                <ArrowDown aria-hidden="true" />
                <span className="font-bold">{item.label}</span>
                <span className="ml-auto font-mono text-xs text-muted-foreground">
                  Section
                </span>
              </CommandItem>
            ))}
          </CommandGroup>

          <CommandGroup heading="Projects">
            {projects.map((project) => (
              <CommandItem
                key={project.slug}
                value={`${project.name} ${project.category} ${project.tech.join(" ")}`}
                onSelect={() => {
                  close();
                  void navigate({
                    to: "/projects/$projectSlug",
                    params: { projectSlug: project.slug },
                  });
                }}
                className="min-h-12 cursor-pointer rounded-xl px-3 py-2.5 data-[selected=true]:bg-accent"
              >
                <Code2 aria-hidden="true" />
                <span className="min-w-0 flex-1 truncate font-bold">{project.name}</span>
                <span className="hidden max-w-40 truncate font-mono text-xs text-muted-foreground sm:block">
                  {project.category}
                </span>
                <ArrowUpRight aria-hidden="true" />
              </CommandItem>
            ))}
          </CommandGroup>

          <CommandGroup heading="Connect">
            {socialItems.map(({ label, href, Icon }) => (
              <CommandItem
                key={label}
                value={`${label} ${href}`}
                onSelect={() => {
                  close();
                  if (href.startsWith("mailto:")) {
                    window.location.href = href;
                  } else {
                    window.open(href, "_blank", "noopener,noreferrer");
                  }
                }}
                className="min-h-12 cursor-pointer rounded-xl px-3 py-2.5 data-[selected=true]:bg-bubblegum"
              >
                <Icon aria-hidden="true" />
                <span className="font-bold">{label}</span>
                <ArrowUpRight className="ml-auto" aria-hidden="true" />
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
        <div className="flex items-center justify-between gap-3 border-t-4 border-border px-4 py-3 font-mono text-[10px] font-bold uppercase text-muted-foreground">
          <span>Portfolio command center</span>
          <span className="rounded border border-border px-2 py-1">ESC to close</span>
        </div>
      </div>
    </CommandDialog>
  );
}