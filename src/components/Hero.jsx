import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiTwitter, FiArrowDown } from "react-icons/fi";
import profile from "../assets/profile.jpeg";

const ROLES = [
  "MERN Stack Developer",
  "React Developer",
  "Full-Stack Engineer",
  "Node.js & Express Developer",
];

function useTypewriter(words, speed = 65, pause = 1400) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    let timeout;

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      setDeleting(false);
      setWordIndex((i) => i + 1);
    } else {
      timeout = setTimeout(() => {
        setText((t) =>
          deleting ? current.slice(0, t.length - 1) : current.slice(0, t.length + 1)
        );
      }, deleting ? speed / 2 : speed);
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words, speed, pause]);

  return text;
}

export default function Hero() {
  const typed = useTypewriter(ROLES);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden"
    >
      <div className="absolute inset-0 grid-fade pointer-events-none" />
      <div
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full blur-3xl opacity-20 pointer-events-none"
        style={{ background: "radial-gradient(circle, var(--color-blue), transparent 70%)" }}
      />
      <div
        className="absolute top-1/3 right-0 w-[500px] h-[500px] rounded-full blur-3xl opacity-20 pointer-events-none"
        style={{ background: "radial-gradient(circle, var(--color-pink), transparent 70%)" }}
      />

      <div className="relative mx-auto max-w-6xl px-5 grid md:grid-cols-2 gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="font-mono text-sm mb-5 flex items-center gap-2" style={{ color: "var(--color-cyan)" }}>
            <span className="w-2 h-2 rounded-full bg-current animate-pulse" />
            available for new projects
          </p>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight">
            Hi, I&apos;m <span className="text-gradient">Sounder Rajan G</span>
          </h1>

          <div className="font-mono text-lg sm:text-xl mt-5 text-[var(--color-muted)] h-8">
            <span className="text-white">&gt; </span>
            {typed}
            <span className="inline-block w-[2px] h-5 ml-0.5 align-middle bg-white animate-pulse" />
          </div>

          <p className="mt-6 text-[var(--color-muted)] max-w-md leading-relaxed">
            I build responsive, modern, and scalable web applications using React,
            the MERN stack, and modern JavaScript technologies to create seamless
            user experiences.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="px-6 py-3 rounded-full font-medium text-white text-sm transition-transform hover:scale-105"
              style={{ background: "linear-gradient(90deg, var(--color-blue), var(--color-pink))" }}
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-full font-medium text-sm border border-white/15 hover:border-white/40 transition-colors"
            >
              Let&apos;s Collaborate
            </a>
          </div>

          <div className="mt-10 flex items-center gap-5 text-[var(--color-muted)]">
            <a href="https://github.com/sounder21" target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-white transition-colors text-xl">
              <FiGithub />
            </a>
            <a href="#" aria-label="LinkedIn" className="hover:text-white transition-colors text-xl">
              <FiLinkedin />
            </a>
            <a href="#" aria-label="Twitter" className="hover:text-white transition-colors text-xl">
              <FiTwitter />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
          className="relative flex justify-center md:justify-end"
        >
          <div className="relative w-64 sm:w-80">
            <div
              className="absolute -inset-3 rounded-[2rem] blur-2xl opacity-40"
              style={{ background: "linear-gradient(135deg, var(--color-blue), var(--color-pink))" }}
            />
            <div className="relative rounded-[2rem] overflow-hidden border border-white/10 aspect-[4/5]">
              <img
                src={profile}
                alt="Sounder Rajan G"
                className="w-full h-full object-cover"
              />
            </div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-8 top-8 glass rounded-xl px-3 py-2 font-mono text-xs shadow-lg hidden sm:block"
            >
              <span style={{ color: "var(--color-cyan)" }}>const</span> stack ={" "}
              <span style={{ color: "var(--color-pink)" }}>&apos;MERN&apos;</span>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute -right-6 bottom-10 glass rounded-xl px-3 py-2 font-mono text-xs shadow-lg hidden sm:block"
            >
              status: <span style={{ color: "var(--color-cyan)" }}>200 OK</span>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[var(--color-muted)] hover:text-white transition-colors"
      >
        <FiArrowDown size={20} />
      </motion.a>
    </section>
  );
}
