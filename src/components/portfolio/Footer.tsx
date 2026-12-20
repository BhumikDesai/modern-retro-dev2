import { Github, Instagram, Linkedin, Mail, Code2 } from "lucide-react";
import { isConfiguredLink, links } from "@/data/portfolio";

const socials = [
  { label: "GitHub", href: links.github, Icon: Github },
  { label: "LinkedIn", href: links.linkedin, Icon: Linkedin },
  { label: "Email", href: `mailto:${links.email}`, Icon: Mail },
  { label: "LeetCode", href: links.leetcode, Icon: Code2 },
  { label: "Instagram", href: links.instagram, Icon: Instagram },
];

const configuredSocials = socials.filter(({ href }) => isConfiguredLink(href));

export function Footer() {
  return (
    <footer className="mx-auto w-full max-w-7xl">
      <div className="brut grid grid-cols-1 items-center gap-4 rounded-4xl bg-grape px-6 py-6 text-center sm:grid-cols-[minmax(0,1fr)_auto] sm:text-left">
        <div className="min-w-0">
          <p className="display-italic text-lg text-primary-foreground">
            © 2026 Bhumik Desai
          </p>
          <p className="font-mono text-xs font-bold">
            Built with React, Tailwind CSS &amp; lots of ☕
          </p>
        </div>
        {configuredSocials.length > 0 ? (
          <ul className="flex justify-center gap-2 sm:justify-end">
            {configuredSocials.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noreferrer"
                  className="social-link brut-sm brut-press grid h-10 w-10 place-items-center rounded-full bg-card"
                >
                  <Icon size={16} strokeWidth={2.5} />
                </a>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </footer>
  );
}
