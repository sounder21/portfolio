import { motion } from "framer-motion";
import { FiExternalLink } from "react-icons/fi";
import SectionTag from "./SectionTag";

const PROJECTS = [
  {
    name: "Payanam",
    tag: "Travel & Booking",
    desc: "A travel booking platform for browsing packages and accommodations, with an admin panel to manage listings, inquiries, and bookings end to end.",
    stack: ["HTML","CSS","BootStrap", "Codignetor", "PhP", "Sql"],
    url: "https://payanam.tours/",
  },
    {
    name: "Tripon.world",
    tag: "Travel & Booking",
    desc: "A travel booking platform for browsing packages and accommodations, with an admin panel to manage listings, inquiries, and bookings end to end.",
    stack: ["HTML","CSS","BootStrap", "Codignetor", "PhP", "Sql"],
    url: "https://tripon.world/",
  },
  {
    name: "Printe",
    tag: "E-Commerce",
    desc: "An online printing store where customers browse products, search, and check out, with cart and login flows built for a smooth shopping experience.",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    url: "https://printe.in/",
  },
  {
    name: "JobSheet",
    tag: "Internal Tool",
    desc: "A job sheet management system for tracking work orders, vendor tasks, and status updates in one organized dashboard.",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    url: "https://job.dmedia.in/",
  },
  {
    name: "JJ Driving School",
    tag: "Business Website",
    desc: "A driving school website showcasing courses and services, with enquiry and booking flows to convert visitors into students.",
    stack: ["HTML","CSS","BootStrap", "Codignetor", "PhP", "Sql"],
    url: "https://jjdrivingschool.in/",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTag index="04" file="projects.js" title="Recent Projects" />
        <p className="text-[var(--color-muted)] max-w-lg mt-4 mb-14">
          A selection of applications I&apos;ve designed and built end to end
          with the MERN stack.
        </p>

        <div className="grid sm:grid-cols-2 gap-6">
          {PROJECTS.map((p, i) => (
            <motion.a
              key={p.name}
              href={p.url}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="group glass rounded-2xl p-6 flex flex-col justify-between min-h-[220px] relative overflow-hidden"
            >
              <div
                className="absolute -top-16 -right-16 w-40 h-40 rounded-full blur-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-500"
                style={{ background: "linear-gradient(135deg, var(--color-blue), var(--color-pink))" }}
              />
              <div className="relative">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="font-mono text-xs" style={{ color: "var(--color-cyan)" }}>
                      {p.tag}
                    </span>
                    <h3 className="font-display text-2xl font-semibold mt-1">{p.name}</h3>
                  </div>
                  <span className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-[var(--color-muted)] group-hover:text-white group-hover:border-white/40 transition-colors shrink-0">
                    <FiExternalLink size={16} />
                  </span>
                </div>
                <p className="text-sm text-[var(--color-muted)] leading-relaxed mt-4">
                  {p.desc}
                </p>
              </div>

              <div className="relative flex flex-wrap gap-2 mt-6">
                {p.stack.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[11px] px-2.5 py-1 rounded-full border border-white/10 text-[var(--color-muted)]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
