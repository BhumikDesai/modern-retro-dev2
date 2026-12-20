
import emailjs from "@emailjs/browser";
import { useState, type FormEvent } from "react";

import {
  ArrowUpRight,
  Code2,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Terminal,
  UserRound,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  isConfiguredLink,
  links,
  profile,
  projects,
  skills,
} from "@/data/portfolio";

import { cn } from "@/lib/utils";

// ==========================================
// EMAILJS CONFIGURATION
// ==========================================

const EMAILJS_SERVICE_ID = "service_lj6luwf";
const EMAILJS_TEMPLATE_ID = "template_zhodw8s";
const EMAILJS_PUBLIC_KEY = "kpQ4gVyn_xJvnvBro";

// ==========================================
// BOARD NAVIGATION
// ==========================================

const commands = [
  { id: "profile", label: "PROFILE", Icon: UserRound },
  { id: "stack", label: "STACK", Icon: Code2 },
  { id: "projects", label: "BUILDS", Icon: Terminal },
  { id: "contact", label: "CONNECT", Icon: Mail },
] as const;

type BoardView = (typeof commands)[number]["id"];

const viewTitles: Record<BoardView, string> = {
  profile: "Operator profile",
  stack: "Tools on the bench",
  projects: "Selected builds",
  contact: "Open a connection",
};

// ==========================================
// SOCIAL PROFILES
// ==========================================

const socialProfiles = [
  { label: "GitHub", href: links.github, Icon: Github },
  { label: "LinkedIn", href: links.linkedin, Icon: Linkedin },
  { label: "Instagram", href: links.instagram, Icon: Instagram },
  { label: "LeetCode", href: links.leetcode, Icon: Code2 },
].filter(({ href }) => isConfiguredLink(href));

const contactProfiles = [
  ...socialProfiles,
  ...(isConfiguredLink(links.email)
    ? [{ label: "Email", href: `mailto:${links.email}`, Icon: Mail }]
    : []),
];

// ==========================================
// CONTACT FORM
// ==========================================

function ContactForm() {
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (sending) return;

    setSending(true);
    setStatus("");
    setSuccess(false);

    try {
      const response = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: name.trim(),
          from_email: senderEmail.trim(),
          subject: subject.trim(),
          message: message.trim(),
        },
        {
          publicKey: EMAILJS_PUBLIC_KEY,
        }
      );

      console.log("EmailJS success:", response.status, response.text);

      setSuccess(true);
      setStatus("Message sent successfully! Thank you for contacting me.");

      setName("");
      setSenderEmail("");
      setSubject("");
      setMessage("");
    } catch (error) {
      console.error("EmailJS sending error:", error);

      setSuccess(false);

      if (error && typeof error === "object" && "text" in error) {
        setStatus(`Failed to send message: ${String(error.text)}`);
      } else {
        setStatus("Message could not be sent. Please try again.");
      }
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="mt-6 max-w-xl">
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* NAME */}
        <div>
          <label
            htmlFor="contact-name"
            className="mb-2 block font-mono text-xs font-bold uppercase text-terminal-foreground/65"
          >
            Your Name
          </label>

          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            required
            minLength={2}
            maxLength={100}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            className="w-full rounded-xl border border-terminal-foreground/30 bg-terminal px-4 py-3 text-sm text-terminal-foreground outline-none placeholder:text-terminal-foreground/40 focus:border-mint"
          />
        </div>

        {/* EMAIL */}
        <div>
          <label
            htmlFor="contact-email"
            className="mb-2 block font-mono text-xs font-bold uppercase text-terminal-foreground/65"
          >
            Your Email
          </label>

          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            value={senderEmail}
            onChange={(e) => setSenderEmail(e.target.value)}
            placeholder="your@email.com"
            className="w-full rounded-xl border border-terminal-foreground/30 bg-terminal px-4 py-3 text-sm text-terminal-foreground outline-none placeholder:text-terminal-foreground/40 focus:border-mint"
          />
        </div>

        {/* SUBJECT */}
        <div>
          <label
            htmlFor="contact-subject"
            className="mb-2 block font-mono text-xs font-bold uppercase text-terminal-foreground/65"
          >
            Subject
          </label>

          <input
            id="contact-subject"
            type="text"
            required
            minLength={3}
            maxLength={150}
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="What would you like to discuss?"
            className="w-full rounded-xl border border-terminal-foreground/30 bg-terminal px-4 py-3 text-sm text-terminal-foreground outline-none placeholder:text-terminal-foreground/40 focus:border-mint"
          />
        </div>

        {/* MESSAGE */}
        <div>
          <label
            htmlFor="contact-message"
            className="mb-2 block font-mono text-xs font-bold uppercase text-terminal-foreground/65"
          >
            Your Message
          </label>

          <textarea
            id="contact-message"
            required
            minLength={5}
            rows={5}
            maxLength={5000}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write your message here..."
            className="w-full resize-none rounded-xl border border-terminal-foreground/30 bg-terminal px-4 py-3 text-sm text-terminal-foreground outline-none placeholder:text-terminal-foreground/40 focus:border-mint"
          />
        </div>

        {/* SEND BUTTON */}
        <Button
          type="submit"
          disabled={sending}
          className="rounded-full bg-mint px-6 font-bold text-ink hover:bg-mint/90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Mail size={16} />

          {sending ? "Sending Message..." : "Send Message"}

          {!sending && <ArrowUpRight size={16} />}
        </Button>

        {/* STATUS */}
        {status && (
          <p
            role="status"
            aria-live="polite"
            className={`rounded-xl border p-3 text-sm font-semibold ${
              success
                ? "border-mint bg-mint/10 text-mint"
                : "border-red-400 bg-red-400/10 text-red-400"
            }`}
          >
            {status}
          </p>
        )}

        <p className="text-xs text-terminal-foreground/55">
          Your message will be delivered directly to my inbox. No email app
          required.
        </p>
      </form>
    </div>
  );
}

// ==========================================
// BOARD OUTPUT
// ==========================================

function BoardOutput({ view }: { view: BoardView }) {
  // PROFILE VIEW
  if (view === "profile") {
    return (
      <div className="grid gap-6 sm:grid-cols-[minmax(0,1fr)_minmax(11rem,0.55fr)]">
        <p className="max-w-2xl text-sm leading-relaxed text-terminal-foreground/85 sm:text-base">
          {profile.intro}
        </p>

        <dl className="grid content-start gap-3 font-mono text-xs">
          <div>
            <dt className="uppercase text-terminal-foreground/55">
              Focus
            </dt>

            <dd className="mt-1 text-terminal-foreground">
              {profile.secondaryTagline}
            </dd>
          </div>

          <div>
            <dt className="uppercase text-terminal-foreground/55">
              Base
            </dt>

            <dd className="mt-1 text-terminal-foreground">
              {profile.location}
            </dd>
          </div>
        </dl>
      </div>
    );
  }

  // STACK VIEW
  if (view === "stack") {
    return (
      <ul className="grid gap-x-8 sm:grid-cols-2">
        {skills.map((group) => (
          <li
            key={group.title}
            className="border-b border-terminal-foreground/20 py-3"
          >
            <h4 className="font-mono text-xs font-bold uppercase text-terminal-foreground">
              {group.title}
            </h4>

            <p className="mt-2 text-xs leading-relaxed text-terminal-foreground/70">
              {group.items.join(" / ")}
            </p>
          </li>
        ))}
      </ul>
    );
  }

  // PROJECTS VIEW
  if (view === "projects") {
    return (
      <ul className="grid gap-x-8 sm:grid-cols-2">
        {projects.map((project, index) => (
          <li
            key={project.slug}
            className="border-b border-terminal-foreground/20 py-3"
          >
            <p className="font-mono text-[10px] text-terminal-foreground/55">
              BUILD_{String(index + 1).padStart(2, "0")} / {project.category}
            </p>

            <h4 className="mt-1 font-bold text-terminal-foreground">
              {project.name}
            </h4>
          </li>
        ))}
      </ul>
    );
  }

  // CONTACT VIEW
  return (
    <div>
      <p className="max-w-xl text-sm leading-relaxed text-terminal-foreground/85 sm:text-base">
        {profile.availability}
      </p>

      <ContactForm />

      {/* SOCIAL LINKS */}
      <div className="mt-7 border-t border-terminal-foreground/20 pt-5">
        <p className="mb-3 font-mono text-xs font-bold uppercase text-terminal-foreground/55">
          Or connect through
        </p>

        <ul className="flex flex-wrap gap-2">
          {contactProfiles.map(({ label, href, Icon }) => (
            <li key={label}>
              <Button
                asChild
                size="sm"
                variant="outline"
                className="rounded-full border-terminal-foreground/40 bg-terminal text-terminal-foreground hover:bg-terminal-foreground/10 hover:text-terminal-foreground"
              >
                <a
                  href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noreferrer"
                >
                  <Icon aria-hidden="true" />

                  {label}

                  {href.startsWith("mailto:") ? null : (
                    <ArrowUpRight aria-hidden="true" />
                  )}
                </a>
              </Button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// ==========================================
// MAIN BUILD BOARD
// ==========================================

export function BuildBoard() {
  const [activeView, setActiveView] =
    useState<BoardView>("profile");

  const stats = [
    {
      label: "Projects",
      value: String(projects.length).padStart(2, "0"),
    },
    {
      label: "Skill groups",
      value: String(skills.length).padStart(2, "0"),
    },
    {
      label: "Public profiles",
      value: String(socialProfiles.length).padStart(2, "0"),
    },
  ];

  return (
    <section
      id="build-board"
      className="mx-auto w-full max-w-7xl"
    >
      <div className="board-grid brut-lg overflow-hidden rounded-4xl bg-terminal p-5 text-terminal-foreground sm:p-8 lg:p-10">
        {/* HEADER */}
        <div className="flex flex-wrap items-start justify-between gap-5 border-b border-terminal-foreground/30 pb-6">
          <div>
            <p className="font-mono text-xs font-bold uppercase text-terminal-foreground/65">
              Interactive portfolio index / 01
            </p>

            <h2 className="display-italic mt-3 text-3xl uppercase sm:text-4xl">
              Build board
            </h2>
          </div>

          <p className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase">
            <span
              className="board-signal h-2.5 w-2.5 rounded-full bg-mint"
              aria-hidden="true"
            />

            {profile.status}
          </p>
        </div>

        {/* MAIN CONTENT */}
        <div className="grid gap-8 pt-6 lg:grid-cols-[minmax(0,1.65fr)_minmax(13rem,0.65fr)] lg:gap-10">
          {/* LEFT SIDE */}
          <div className="min-w-0">
            {/* TERMINAL HEADER */}
            <div className="flex items-center gap-2 font-mono text-xs text-terminal-foreground/65">
              <Terminal size={16} aria-hidden="true" />

              <span>bhumik@portfolio</span>

              <span className="text-terminal-foreground/40">
                /
              </span>

              <span>{activeView}</span>
            </div>

            {/* NAVIGATION BUTTONS */}
            <div
              className="mt-5 flex flex-wrap gap-2"
              role="group"
              aria-label="Build board views"
            >
              {commands.map(({ id, label, Icon }) => (
                <Button
                  key={id}
                  type="button"
                  size="sm"
                  variant="outline"
                  aria-pressed={activeView === id}
                  onClick={() => setActiveView(id)}
                  className={cn(
                    "rounded-full border-terminal-foreground/35 bg-terminal px-3 font-mono text-[10px] font-bold tracking-normal text-terminal-foreground hover:bg-terminal-foreground/10 hover:text-terminal-foreground",
                    activeView === id &&
                      "border-mint bg-mint text-ink hover:bg-mint/90 hover:text-ink"
                  )}
                >
                  <Icon aria-hidden="true" />

                  {label}
                </Button>
              ))}
            </div>

            {/* OUTPUT AREA */}
            <div className="mt-6 border-y border-terminal-foreground/30 py-5">
              <p className="font-mono text-[11px] text-terminal-foreground/55">
                $ portfolio --view {activeView}
              </p>

              <h3 className="display-italic mt-2 text-2xl sm:text-3xl">
                {viewTitles[activeView]}
              </h3>

              <div
                key={activeView}
                className="board-output-enter mt-5 min-h-60"
                aria-live="polite"
              >
                <BoardOutput view={activeView} />
              </div>
            </div>

            <p className="mt-4 font-mono text-[10px] uppercase text-terminal-foreground/55">
              End of index <span aria-hidden="true">—</span> next build loading soon
            </p>
          </div>

          {/* RIGHT SIDEBAR */}
          <aside className="border-t border-terminal-foreground/30 pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <p className="font-mono text-xs font-bold uppercase text-terminal-foreground/65">
              Portfolio signal
            </p>

            <dl className="mt-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-baseline justify-between gap-4 border-b border-terminal-foreground/20 py-4"
                >
                  <dt className="text-sm text-terminal-foreground/70">
                    {stat.label}
                  </dt>

                  <dd className="font-mono text-3xl font-bold text-terminal-foreground">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-6 max-w-xs text-sm leading-relaxed text-terminal-foreground/75">
              A live index of the work, tools and ways to reach Bhumik.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
