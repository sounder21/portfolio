import { FiGithub, FiLinkedin, FiTwitter, FiInstagram } from "react-icons/fi";

const LINKS = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

const SOCIALS = [
  { href: "https://github.com/sounder21", Icon: FiGithub, label: "GitHub" },
  { href: "#", Icon: FiLinkedin, label: "LinkedIn" },
  { href: "#", Icon: FiTwitter, label: "Twitter" },
  { href: "#", Icon: FiInstagram, label: "Instagram" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 mt-10">
      <div className="mx-auto max-w-6xl px-5 py-10 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="font-mono text-lg font-semibold">
            <span style={{ color: "var(--color-cyan)" }}>~/</span>
            Sounder Rajan G
          </div>

          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 font-mono text-sm text-[var(--color-muted)]">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-white transition-colors">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="w-9 h-9 rounded-full glass flex items-center justify-center text-[var(--color-muted)] hover:text-white transition-colors"
              >
                <s.Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        <div
          className="h-px w-full"
          style={{ background: "linear-gradient(90deg, transparent, var(--color-blue), var(--color-pink), transparent)" }}
        />

        <p className="text-center font-mono text-xs text-[var(--color-muted)]">
          © {new Date().getFullYear()} Sounder Rajan G · Built with React &amp; Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
