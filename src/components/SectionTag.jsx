import { motion } from "framer-motion";

// Signature motif: every section is introduced like a line of code,
// e.g.  // 02  services.js
export default function SectionTag({ index, file, title }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="mb-4"
    >
      <span className="font-mono text-sm text-cyan-400/80" style={{ color: "var(--color-cyan)" }}>
        {`// ${index}  ${file}`}
      </span>
      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold mt-2 tracking-tight">
        {title}
      </h2>
    </motion.div>
  );
}
