import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
const bgSrc = "/tnt303-bg.jpeg";

const contactItems = [
  { icon: Mail, label: "Email", value: "saumitra0307@gmail.com" },
  { icon: Phone, label: "Phone", value: "+91 83192 53734" },
  { icon: MapPin, label: "Location", value: "India 🇮🇳" },
  { icon: Clock, label: "Hours", value: "Mon–Fri  9AM–6PM IST" },
];

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", brand: "", email: "", target: "" });

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const rawBgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const bgY = useSpring(rawBgY, { stiffness: 40, damping: 15 });

  const { scrollYProgress: headerProg } = useScroll({ target: sectionRef, offset: ["start 80%", "start 30%"] });
  const headerY = useTransform(headerProg, [0, 1], [70, 0]);
  const headerOp = useTransform(headerProg, [0, 1], [0, 1]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setSubmitted(true); };

  return (
    <section id="contact" ref={sectionRef} className="relative overflow-hidden py-36">
      <motion.div className="absolute inset-0 w-full h-[120%] -top-[10%] pointer-events-none" style={{ y: bgY }}>
        <img src={bgSrc} alt="" className="w-full h-full object-cover object-center" draggable={false} />
      </motion.div>
      <div className="absolute inset-0 bg-black/90 pointer-events-none" />
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at bottom center, rgba(139,0,0,0.2) 0%, transparent 60%)" }} />

      <div className="relative z-10 container mx-auto px-6">
        <motion.div style={{ y: headerY, opacity: headerOp }} className="mb-20">
          <div className="flex items-center gap-5 mb-6">
            <div className="w-16 h-px bg-red-600" />
            <span className="text-red-500 tracking-[0.4em] text-xs font-bold uppercase">Establish Contact</span>
          </div>
          <h2 className="font-serif leading-none" style={{ fontSize: "clamp(3rem, 9vw, 8rem)" }}>
            <span className="text-white">READY FOR </span>
            <span className="text-transparent" style={{ WebkitTextStroke: "2px #cc0000", textShadow: "0 0 30px rgba(204,0,0,0.4)" }}>REPORTING.</span>
          </h2>
          <p className="text-white/40 text-lg mt-4 font-light">
            Establish contact. Give us the target, and we will handle the details.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
          {/* Form */}
          <motion.div className="lg:col-span-3"
            initial={{ opacity: 0, x: -60 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>
            {submitted ? (
              <motion.div className="flex flex-col items-center justify-center text-center py-24 border border-white/6 bg-black/50"
                initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 12 }}
                  className="w-20 h-20 border-2 border-red-600 flex items-center justify-center mb-8 shadow-[0_0_50px_rgba(204,0,0,0.5)]">
                  <svg className="w-10 h-10 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </motion.div>
                <div className="w-20 h-px bg-red-600 mb-8" />
                <p className="font-serif text-2xl md:text-3xl text-white mb-4 max-w-md">
                  "One of our lieutenants will reach out to you shortly."
                </p>
                <p className="text-white/50 text-base tracking-widest uppercase">Until then, hold the line, soldier.</p>
                <div className="w-20 h-px bg-red-600 mt-8" />
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-0" data-testid="contact-form">
                {[
                  { name: "name", label: "Name", type: "text", required: true },
                  { name: "brand", label: "Brand / Company", type: "text", required: true },
                  { name: "email", label: "Corporate Email", type: "email", required: true },
                  { name: "target", label: "The Target (Brief details — optional)", type: "text", required: false },
                ].map((field, i) => (
                  <div key={field.name} className="relative pt-6">
                    <input
                      type={field.type}
                      name={field.name}
                      required={field.required}
                      value={(form as any)[field.name]}
                      onChange={handleChange}
                      data-testid={`input-${field.name}`}
                      placeholder=" "
                      className="peer w-full bg-transparent border-0 border-b border-white/20 text-white text-base py-3 px-0
                        focus:outline-none focus:border-red-600 transition-colors duration-300
                        placeholder-transparent"
                    />
                    <label className="absolute left-0 top-2 text-xs font-bold tracking-[0.25em] text-white/35 uppercase
                      peer-focus:text-red-500 peer-focus:tracking-[0.3em] transition-all duration-300
                      peer-not-placeholder-shown:text-white/25">
                      {field.label}
                    </label>
                    <div className="h-px w-0 bg-red-600 peer-focus:w-full transition-all duration-500" />
                    {i < 3 && <div className="mt-6" />}
                  </div>
                ))}

                <motion.button type="submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                  data-testid="button-submit"
                  className="group relative w-full mt-14 py-5 bg-red-700 text-white font-bold uppercase tracking-[0.3em] text-sm
                    overflow-hidden shadow-[0_0_30px_rgba(204,0,0,0.3)] hover:shadow-[0_0_60px_rgba(204,0,0,0.6)] transition-shadow duration-400">
                  <div className="absolute inset-0 bg-red-500 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />
                  <span className="relative z-10">Establish Contact</span>
                </motion.button>
              </form>
            )}
          </motion.div>

          {/* Info */}
          <motion.div className="lg:col-span-2 flex flex-col justify-between gap-10"
            initial={{ opacity: 0, x: 60 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}>
            <div>
              <h3 className="font-serif text-3xl text-white mb-2">Operations Center</h3>
              <p className="text-white/35 text-sm mb-10 tracking-wide">Based in India — striking targets across the globe.</p>
              <div className="space-y-6">
                {contactItems.map((item, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                    className="flex items-center gap-5 group">
                    <div className="w-12 h-12 border border-red-900/50 flex items-center justify-center flex-shrink-0
                      group-hover:border-red-600 group-hover:shadow-[0_0_15px_rgba(204,0,0,0.3)] transition-all duration-400">
                      <item.icon className="w-5 h-5 text-red-600" />
                    </div>
                    <div>
                      <p className="text-white/25 text-xs uppercase tracking-wider">{item.label}</p>
                      <p className="text-white font-medium text-sm">{item.value}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="border border-white/6 bg-black/50 p-8 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-red-700/60" />
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-red-700/60" />
              <p className="text-white/45 text-sm leading-relaxed italic">
                "We don't take on projects — we take on missions. If you're not ready to dominate your market, we're not the right fit."
              </p>
              <p className="text-red-500 text-xs font-bold mt-4 tracking-[0.25em]">— TNT 303 COMMAND</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
