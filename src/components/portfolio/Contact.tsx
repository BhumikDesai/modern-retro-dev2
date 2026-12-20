
import emailjs from "@emailjs/browser";
import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  Github,
  Instagram,
  Linkedin,
  Mail,
} from "lucide-react";

import { isConfiguredLink, links } from "@/data/portfolio";

// EmailJS configuration
const EMAILJS_SERVICE_ID = "service_lj6luwf";
const EMAILJS_TEMPLATE_ID = "template_zhodw8s";
const EMAILJS_PUBLIC_KEY = "kpQ4gVyn_xJvnvBro";

const fields = [
  {
    name: "name",
    label: "Name",
    type: "text",
    placeholder: "Your name",
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    placeholder: "you@example.com",
  },
  {
    name: "subject",
    label: "Subject",
    type: "text",
    placeholder: "What's this about?",
  },
] as const;

const socialLinks = [
  {
    label: "Email",
    href: `mailto:${links.email}`,
    Icon: Mail,
    color: "bg-card",
  },
  {
    label: "GitHub",
    href: links.github,
    Icon: Github,
    color: "bg-bubblegum",
  },
  {
    label: "LinkedIn",
    href: links.linkedin,
    Icon: Linkedin,
    color: "bg-mint",
  },
  {
    label: "Instagram",
    href: links.instagram,
    Icon: Instagram,
    color: "bg-tangerine",
  },
].filter(({ href }) => isConfiguredLink(href));

export function Contact() {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (sending) return;

    const form = e.currentTarget;
    const data = new FormData(form);

    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const subject = String(data.get("subject") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!name || !email || !subject || !message) {
      setStatus("Please fill in all fields.");
      setSent(false);
      return;
    }

    setSending(true);
    setStatus("");
    setSent(false);

    try {
      const response = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: name,
          from_email: email,
          subject: subject,
          message: message,
        },
        {
          publicKey: EMAILJS_PUBLIC_KEY,
        }
      );

      console.log("EmailJS response:", response.status, response.text);

      setSent(true);
      setStatus(
        "Message sent successfully! Thanks for reaching out. I'll get back to you soon."
      );

      form.reset();
    } catch (error) {
      console.error("EmailJS error:", error);

      setSent(false);

      if (error && typeof error === "object" && "text" in error) {
        setStatus(`Failed to send message: ${String(error.text)}`);
      } else {
        setStatus(
          "Unable to send your message right now. Please try again later."
        );
      }
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="brut mx-auto w-full max-w-7xl rounded-4xl bg-lemon p-5 sm:p-8 lg:p-12"
    >
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-10">
        <div>
          <h2 className="display-italic text-4xl leading-tight sm:text-5xl">
            Let's Build Something.
          </h2>

          <p className="mt-5 max-w-md text-base font-medium leading-relaxed sm:text-lg">
            Have an idea, internship opportunity, project or just want to
            connect? Feel free to reach out.
          </p>

          {socialLinks.length > 0 ? (
            <ul className="mt-8 grid gap-3">
              {socialLinks.map(({ label, href, Icon, color }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={
                      href.startsWith("mailto:") ? undefined : "_blank"
                    }
                    rel="noreferrer"
                    className={`social-link brut brut-hover flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-extrabold ${color}`}
                  >
                    <Icon size={18} strokeWidth={2.5} />
                    {label === "Email" ? links.email : label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        {/* EMAILJS CONTACT FORM */}
        <form
          onSubmit={handleSubmit}
          className="brut rounded-3xl bg-bubblegum p-5 sm:p-7"
        >
          <div className="grid gap-4">
            {fields.map((f) => (
              <label key={f.name} className="block">
                <span className="font-mono text-xs font-bold uppercase">
                  {f.label}
                </span>

                <input
                  required
                  name={f.name}
                  type={f.type}
                  minLength={f.name === "name" ? 2 : f.name === "subject" ? 3 : undefined}
                  maxLength={f.name === "email" ? 254 : 150}
                  placeholder={f.placeholder}
                  autoComplete={
                    f.name === "name"
                      ? "name"
                      : f.name === "email"
                      ? "email"
                      : "off"
                  }
                  className="brut-sm mt-2 w-full rounded-2xl bg-card px-4 py-3 text-sm font-semibold outline-none focus:ring-4 focus:ring-ring"
                />
              </label>
            ))}

            <label className="block">
              <span className="font-mono text-xs font-bold uppercase">
                Message
              </span>

              <textarea
                required
                name="message"
                minLength={5}
                maxLength={5000}
                rows={5}
                placeholder="Tell me about it..."
                className="brut-sm mt-2 w-full resize-none rounded-2xl bg-card px-4 py-3 text-sm font-semibold outline-none focus:ring-4 focus:ring-ring"
              />
            </label>

            <button
              type="submit"
              disabled={sending}
              className="brut brut-press flex w-full items-center justify-center gap-2 rounded-full bg-mint px-5 py-3.5 text-sm font-extrabold uppercase disabled:cursor-not-allowed disabled:opacity-60"
            >
              {sending ? "Sending..." : "Send Message"}

              {!sending && <ArrowRight size={18} strokeWidth={3} />}
            </button>

            {status && (
              <p
                role="status"
                aria-live="polite"
                className={`brut-sm rounded-2xl bg-card px-4 py-3 text-center text-xs font-bold ${
                  sent ? "text-green-700" : "text-red-600"
                }`}
              >
                {status}
              </p>
            )}

            <p className="text-center text-xs font-semibold opacity-70">
              Your message will be delivered directly to my inbox.
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
