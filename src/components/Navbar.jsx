import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LINKS = [
  { href: "#home", label: "home" },
  { href: "#about", label: "about" },
  { href: "#skills", label: "skills" },
  { href: "#services", label: "services" },
  { href: "#projects", label: "projects" },
  { href: "#contact", label: "contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = LINKS.map((l) => document.querySelector(l.href));
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => s && obs.observe(s));
    return () => obs.disconnect();
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div
        className={`mx-auto max-w-6xl px-5 flex items-center justify-between rounded-2xl transition-all duration-300 ${
          scrolled ? "glass py-2.5 px-5 mx-4 sm:mx-auto" : ""
        }`}
      >
        <a href="#home" className="font-mono text-sm sm:text-base font-semibold tracking-tight">
          <span style={{ color: "var(--color-cyan)" }}>~/</span>
          <span className="text-white">sounder</span>
          <span style={{ color: "var(--color-pink)" }}>.dev</span>
        </a>

        <nav className="hidden md:flex items-center gap-1 font-mono text-sm">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`px-3 py-1.5 rounded-lg transition-colors ${
                active === l.href.slice(1)
                  ? "text-white"
                  : "text-[var(--color-muted)] hover:text-white"
              }`}
            >
              {active === l.href.slice(1) && (
                <span style={{ color: "var(--color-cyan)" }}>&lt;</span>
              )}
              {l.label}
              {active === l.href.slice(1) && (
                <span style={{ color: "var(--color-cyan)" }}>/&gt;</span>
              )}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-2 font-mono text-sm px-4 py-2 rounded-full text-white"
          style={{ background: "linear-gradient(90deg, var(--color-blue), var(--color-pink))" }}
        >
          say_hello()
        </a>

        <button
          className="md:hidden text-white p-2"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <div className="w-6 h-5 flex flex-col justify-between">
            <span
              className={`h-0.5 w-full bg-white transition-transform ${
                open ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span className={`h-0.5 w-full bg-white transition-opacity ${open ? "opacity-0" : ""}`} />
            <span
              className={`h-0.5 w-full bg-white transition-transform ${
                open ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </div>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass mx-4 mt-3 rounded-2xl overflow-hidden"
          >
            <nav className="flex flex-col p-4 gap-1 font-mono text-sm">
              {LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="px-3 py-2.5 rounded-lg text-[var(--color-muted)] hover:text-white hover:bg-white/5"
                >
                  {l.label}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
