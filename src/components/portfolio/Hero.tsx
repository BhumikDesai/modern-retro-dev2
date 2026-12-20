import { Download, Github, Instagram, Linkedin, Mail, Code2, Send } from "lucide-react";
import profileImg from "@/assets/Screenshot 2026-11-24 012410.png";
import { isConfiguredLink, profile, links } from "@/data/portfolio";
import { TerminalCard } from "./Terminal";

const socials = [
  { label: "GitHub", href: links.github, Icon: Github },
  { label: "LinkedIn", href: links.linkedin, Icon: Linkedin },
  { label: "Email", href: `mailto:${links.email}`, Icon: Mail },
  { label: "LeetCode", href: links.leetcode, Icon: Code2 },
  { label: "Instagram", href: links.instagram, Icon: Instagram },
];

const configuredSocials = socials.filter(({ href }) => isConfiguredLink(href));

export function Hero() {
  return (
    <section id="home" className="mx-auto w-full max-w-7xl">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)] lg:gap-8">
        {/* Left: identity card */}
        <div className="opening-identity brut brut-hover rounded-4xl bg-card p-6 text-center sm:p-8">
          <div className="profile-photo-stage">
            <img
              src={profileImg}
              alt="Bhumik Desai"
              width={816}
              height={816}
              className="brut relative z-10 h-40 w-40 rounded-full object-cover sm:h-48 sm:w-48"
            />
          </div>
          <h1 className="display-italic mt-6 text-3xl uppercase sm:text-4xl">
            {profile.name}
          </h1>
          <p className="brut-sm mt-4 inline-block rounded-full bg-primary px-4 py-2 font-mono text-xs font-bold text-primary-foreground sm:text-sm">
            {profile.handle}
          </p>

          <div className="mt-6 space-y-3 border-t-4 border-border pt-6 text-left font-mono text-xs sm:text-sm">
            <p>
              <span className="brut-sm mr-2 rounded-md bg-lemon px-2 py-0.5 font-bold">
                [LOCATION]
              </span>
              {profile.location}
            </p>
            <p>
              <span className="brut-sm mr-2 rounded-md bg-mint px-2 py-0.5 font-bold">
                [STATUS]
              </span>
              {profile.status}
            </p>
            <p>
              <span className="brut-sm mr-2 rounded-md bg-bubblegum px-2 py-0.5 font-bold">
                [MISSION]
              </span>
              {profile.mission}
            </p>
          </div>

          <div className="mt-6 grid gap-3">
            <a
              href="resume2.pdf"
              download="Bhumik_Desai_Resume.pdf"
              className="brut brut-press flex items-center justify-center gap-2 rounded-full bg-mint px-5 py-3 text-sm font-extrabold uppercase"
            >
              <Download size={18} strokeWidth={3} />
              Download Resume
            </a>
            <a
              href="#contact"
              className="brut brut-press flex items-center justify-center gap-2 rounded-full bg-bubblegum px-5 py-3 text-sm font-extrabold uppercase"
            >
              <Send size={18} strokeWidth={3} /> Contact Me
            </a>
          </div>

          {configuredSocials.length > 0 ? (
            <ul className="mt-6 flex flex-wrap justify-center gap-3">
              {configuredSocials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noreferrer"
                    className="social-link brut-sm brut-press grid h-11 w-11 place-items-center rounded-full bg-card"
                  >
                    <Icon size={18} strokeWidth={2.5} />
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        {/* Right: intro + terminal */}
        <div className="grid gap-6 lg:gap-8">
          <div className="opening-copy brut rounded-4xl bg-lemon p-6 sm:p-9">
            <p className="brut-sm inline-block rounded-full bg-card px-3 py-1 font-mono text-[11px] font-bold uppercase">
              {profile.tagline}
            </p>
            <h2 className="display-italic mt-4 text-4xl sm:text-5xl">Hi people!</h2>
            <p className="mt-5 text-base font-medium leading-relaxed sm:text-lg">
              {profile.intro}
            </p>
            <p className="mt-4 text-base font-medium leading-relaxed sm:text-lg">
              {profile.introSecondary}
            </p>
            <div className="brut brut-hover mt-7 rounded-2xl bg-card px-5 py-4 text-sm font-extrabold sm:text-base">
              🚀 Open to Software Development &amp; AI/ML Opportunities
            </div>
            <p className="mt-4 font-mono text-xs font-bold uppercase opacity-80">
              {profile.secondaryTagline}
            </p>
          </div>

          <div className="opening-terminal">
            <TerminalCard />
          </div>
        </div>
      </div>
    </section>
  );
}
