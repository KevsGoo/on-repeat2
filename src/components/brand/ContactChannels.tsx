import { ExternalLink, Instagram, Mail, Music, Twitter } from "lucide-react";

const channels = [
  {
    label: "Envíanos un correo",
    text: "onrepeattco@gmail.com",
    href: "mailto:onrepeattco@gmail.com",
    icon: Mail,
  },
  {
    label: "Síguenos en Instagram",
    text: "@onrepeat.col",
    href: "https://www.instagram.com/onrepeat.col/",
    icon: Instagram,
  },
  {
    label: "Síguenos en TikTok",
    text: "@onrepeat.col",
    href: "https://www.tiktok.com/@onrepeat.col",
    icon: Music,
  },
  {
    label: "Síguenos en Twitter",
    text: "@onrepeatcol",
    href: "https://twitter.com/onrepeatcol",
    icon: Twitter,
  },
  {
    label: "Escúchanos en Spotify",
    text: "On Repeat",
    href: "https://open.spotify.com/user/31h3wf3qxpang7mencnlcpr7j6jy?si=e641fb32f6be461d",
    icon: ExternalLink,
  },
];

interface ContactChannelsProps {
  tone?: "ink" | "bone";
}

export function ContactChannels({ tone = "ink" }: ContactChannelsProps) {
  const dark = tone === "bone";

  return (
    <div>
      <p
        className={`or-mono text-[12px] leading-[1.2] tracking-[0.36px] ${
          dark ? "text-[var(--or-paper-cream)]/60" : "text-[var(--or-ink)]/60"
        }`}
      >
        Canales
      </p>
      <div className="mt-3 grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-5">
        {channels.map((channel) => {
          const Icon = channel.icon;
          return (
            <a
              key={channel.label}
              href={channel.href}
              target={channel.href.startsWith("mailto:") ? undefined : "_blank"}
              rel={channel.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
              className={`group flex min-h-11 items-center justify-between gap-3 border-b py-3 ${
                dark ? "border-[var(--or-line)]" : "border-[var(--or-line-ink)]"
              }`}
            >
              <span
                className={`or-mono flex items-center gap-2 text-[12px] leading-[1.4] tracking-[0.36px] ${
                  dark ? "text-[var(--or-paper-cream)]" : "text-[var(--or-ink)]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                {channel.label}
              </span>
              <span
                className={`or-mono text-[12px] leading-[1.4] tracking-[0.36px] transition-colors ${
                  dark
                    ? "text-[var(--or-paper-cream)]/60 group-hover:text-[var(--or-rust)]"
                    : "text-[var(--or-ink)]/60 group-hover:text-[var(--or-rust)]"
                }`}
              >
                {channel.text} <span aria-hidden="true">↗</span>
              </span>
            </a>
          );
        })}
      </div>
    </div>
  );
}

export default ContactChannels;
