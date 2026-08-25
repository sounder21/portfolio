import { motion } from "framer-motion";
import {
  FiLayout,
  FiServer,
  FiDatabase,
  FiLock,
  FiShoppingCart,
  FiUploadCloud,
} from "react-icons/fi";
import SectionTag from "./SectionTag";

const SERVICES = [
  {
    Icon: FiLayout,
    title: "Full-Stack Web Development",
    desc: "End-to-end MERN applications — from database schema to polished UI — built to be fast and maintainable.",
  },
  {
    Icon: FiServer,
    title: "Backend & API Development",
    desc: "RESTful APIs with Node.js and Express, designed with clean structure, validation, and error handling.",
  },
  {
    Icon: FiDatabase,
    title: "Database Design & Management",
    desc: "MongoDB schema design and queries tuned for performance as your application's data grows.",
  },
  {
    Icon: FiLock,
    title: "Authentication & Authorization",
    desc: "Secure login flows, role-based access, and protected routes using JWT and modern best practices.",
  },
  {
    Icon: FiShoppingCart,
    title: "Responsive UI Development",
    desc: "Interfaces built with React and Tailwind CSS that look and feel right on every screen size.",
  },
  {
    Icon: FiUploadCloud,
    title: "Deployment & Hosting Support",
    desc: "Shipping applications to production with sensible environments, builds, and hosting setups.",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTag index="03" file="services.js" title="Services I Provide" />
        <p className="text-[var(--color-muted)] max-w-lg mt-4 mb-14">
          I build responsive, modern, and scalable web applications using
          React, the MERN stack, and modern JavaScript technologies to create
          seamless user experiences.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              whileHover={{ y: -6, borderColor: "rgba(255,255,255,0.25)" }}
              className="glass rounded-2xl p-6"
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                style={{ background: "linear-gradient(135deg, var(--color-blue), var(--color-pink))" }}
              >
                <s.Icon className="text-white" size={20} />
              </div>
              <h3 className="font-display text-lg font-semibold mb-2">{s.title}</h3>
              <p className="text-sm text-[var(--color-muted)] leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
