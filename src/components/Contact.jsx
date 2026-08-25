import { useState } from "react";
import { motion } from "framer-motion";
import { FiMail, FiPhone, FiMapPin, FiSend, FiCheck } from "react-icons/fi";
import SectionTag from "./SectionTag";

const EMAIL = "rajansounder31@gmail.com";
const PHONE = "+91 63790 65636";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name} (${form.email})`
    );
    const subject = encodeURIComponent(form.subject || `Portfolio enquiry from ${form.name}`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTag index="05" file="contact.js" title="Get in touch today" />
        <p className="text-[var(--color-muted)] max-w-lg mt-4 mb-14">
          Have a project in mind? Let&apos;s connect and discuss how I can help
          bring your ideas to life.
        </p>

        <div className="grid md:grid-cols-5 gap-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="md:col-span-2 flex flex-col justify-between"
          >
            <div>
              <p className="text-[var(--color-muted)] leading-relaxed mb-8">
                I&apos;m always open to discussing new projects, creative ideas,
                or opportunities to be part of your vision.
              </p>
              <div className="space-y-5">
                <a href={`mailto:${EMAIL}`} className="flex items-center gap-3 group">
                  <span className="w-10 h-10 rounded-full glass flex items-center justify-center shrink-0">
                    <FiMail style={{ color: "var(--color-cyan)" }} />
                  </span>
                  <span className="text-sm group-hover:text-white text-[var(--color-muted)] transition-colors break-all">
                    {EMAIL}
                  </span>
                </a>
                <a href={`tel:${PHONE.replace(/\s/g, "")}`} className="flex items-center gap-3 group">
                  <span className="w-10 h-10 rounded-full glass flex items-center justify-center shrink-0">
                    <FiPhone style={{ color: "var(--color-cyan)" }} />
                  </span>
                  <span className="text-sm group-hover:text-white text-[var(--color-muted)] transition-colors">
                    {PHONE}
                  </span>
                </a>
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full glass flex items-center justify-center shrink-0">
                    <FiMapPin style={{ color: "var(--color-cyan)" }} />
                  </span>
                  <span className="text-sm text-[var(--color-muted)]">
                    Trichy, Tamil Nadu, India
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-3 glass rounded-2xl p-6 sm:p-8 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="name" className="font-mono text-xs text-[var(--color-muted)]">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="mt-2 w-full bg-transparent border border-white/15 rounded-xl px-4 py-3 text-sm outline-none focus:border-[var(--color-cyan)] transition-colors"
                />
              </div>
              <div>
                <label htmlFor="email" className="font-mono text-xs text-[var(--color-muted)]">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@email.com"
                  className="mt-2 w-full bg-transparent border border-white/15 rounded-xl px-4 py-3 text-sm outline-none focus:border-[var(--color-cyan)] transition-colors"
                />
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="font-mono text-xs text-[var(--color-muted)]">
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder="Project enquiry"
                className="mt-2 w-full bg-transparent border border-white/15 rounded-xl px-4 py-3 text-sm outline-none focus:border-[var(--color-cyan)] transition-colors"
              />
            </div>

            <div>
              <label htmlFor="message" className="font-mono text-xs text-[var(--color-muted)]">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder="Please type your message here..."
                className="mt-2 w-full bg-transparent border border-white/15 rounded-xl px-4 py-3 text-sm outline-none focus:border-[var(--color-cyan)] transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-medium text-sm text-white transition-transform hover:scale-[1.02]"
              style={{ background: "linear-gradient(90deg, var(--color-blue), var(--color-pink))" }}
            >
              {sent ? <FiCheck /> : <FiSend />}
              {sent ? "Opening your email app…" : "Send message"}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
