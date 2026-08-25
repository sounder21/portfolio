import { motion } from "framer-motion";
import SectionTag from "./SectionTag";

const FIELDS = [
  { key: "name", value: '"Sounder Rajan G"' },
  { key: "role", value: '"MERN Stack Developer"' },
  { key: "location", value: '"Trichy, Tamil Nadu"' },
  { key: "focus", value: '["React", "Node.js", "Express", "MongoDB"]' },
  { key: "available", value: "true" },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTag index="01" file="about.md" title="About Me" />

        <div className="grid md:grid-cols-5 gap-12 mt-10 items-start">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="md:col-span-3 text-[var(--color-muted)] leading-relaxed text-base sm:text-lg"
          >
            I&apos;m a Software Developer with experience building responsive and
            scalable web applications using the MERN stack. I enjoy creating
            clean, intuitive user interfaces and developing efficient full-stack
            solutions that deliver seamless user experiences.
            <br />
            <br />
            Through internships, client projects, and real-world application
            development, I&apos;ve gained practical experience in building
            maintainable applications — while continuously learning modern
            technologies to grow as a developer.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-2 glass rounded-2xl overflow-hidden"
          >
            <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/10">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
              <span className="ml-2 font-mono text-xs text-[var(--color-muted)]">profile.json</span>
            </div>
            <pre className="font-mono text-xs sm:text-sm p-5 leading-7 overflow-x-auto">
              <code>
                <span className="text-[var(--color-muted)]">{"{"}</span>
                {"\n"}
                {FIELDS.map((f, i) => (
                  <span key={f.key}>
                    {"  "}
                    <span style={{ color: "var(--color-cyan)" }}>&quot;{f.key}&quot;</span>
                    <span className="text-[var(--color-muted)]">: </span>
                    <span style={{ color: "var(--color-pink)" }}>{f.value}</span>
                    {i < FIELDS.length - 1 && <span className="text-[var(--color-muted)]">,</span>}
                    {"\n"}
                  </span>
                ))}
                <span className="text-[var(--color-muted)]">{"}"}</span>
              </code>
            </pre>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
