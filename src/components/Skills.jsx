import { motion } from "framer-motion";
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiTailwindcss,
  SiBootstrap,
  SiPostman,
  SiGit,
} from "react-icons/si";
import { TbApi } from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";
import SectionTag from "./SectionTag";

const GROUPS = [
  {
    label: "Frontend",
    items: [
      { name: "HTML5", Icon: SiHtml5, color: "#e34f26" },
      { name: "CSS3", Icon: SiCss, color: "#1572b6" },
      { name: "JavaScript", Icon: SiJavascript, color: "#f7df1e" },
      { name: "React", Icon: SiReact, color: "#61dafb" },
      { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#38bdf8" },
      { name: "Bootstrap", Icon: SiBootstrap, color: "#7952b3" },
    ],
  },
  {
    label: "Backend",
    items: [
      { name: "Node.js", Icon: SiNodedotjs, color: "#3c873a" },
      { name: "Express", Icon: SiExpress, color: "#ffffff" },
      { name: "MongoDB", Icon: SiMongodb, color: "#47a248" },
      { name: "REST APIs", Icon: TbApi, color: "#4f7bff" },
    ],
  },
  {
    label: "Tools",
    items: [
      { name: "VS Code", Icon: VscVscode, color: "#007acc" },
      { name: "Postman", Icon: SiPostman, color: "#ff6c37" },
      { name: "Git", Icon: SiGit, color: "#f05032" },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTag index="02" file="skills.js" title="Skills & Technologies" />
        <p className="text-[var(--color-muted)] max-w-lg mt-4 mb-14">
          The languages, frameworks, and tools I reach for when turning an idea
          into a working product.
        </p>

        <div className="space-y-12">
          {GROUPS.map((group, gi) => (
            <div key={group.label}>
              <span className="font-mono text-xs uppercase tracking-widest text-[var(--color-muted)]">
                {group.label}
              </span>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4 mt-4">
                {group.items.map((s, i) => (
                  <motion.div
                    key={s.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.4, delay: (gi * 0.05) + i * 0.04 }}
                    whileHover={{ y: -6 }}
                    className="glass rounded-xl flex flex-col items-center justify-center gap-2.5 py-6 px-3 group"
                  >
                    <s.Icon
                      size={28}
                      color={s.color}
                      className="transition-transform group-hover:scale-110"
                    />
                    <span className="text-xs font-medium text-center text-[var(--color-muted)] group-hover:text-white transition-colors">
                      {s.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
