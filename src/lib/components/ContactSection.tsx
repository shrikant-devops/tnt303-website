import { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";

import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
} from "lucide-react";

const contactItems = [
  {
    icon: Mail,
    label: "Email",
    value: "saumitra0307@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 83192 53734",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "India 🇮🇳",
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon–Fri 9AM–6PM IST",
  },
];

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    name: "",
    business: "",
    email: "",
    phone: "",
    message: "",
  });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const rawBgY = useTransform(
    scrollYProgress,
    [0, 1],
    ["-10%", "10%"]
  );

  const bgY = useSpring(rawBgY, {
    stiffness: 40,
    damping: 15,
  });

  const { scrollYProgress: headerProg } = useScroll({
    target: sectionRef,
    offset: ["start 80%", "start 30%"],
  });

  const headerY = useTransform(
    headerProg,
    [0, 1],
    [70, 0]
  );

  const headerOp = useTransform(
    headerProg,
    [0, 1],
    [0, 1]
  );

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
  ) =>
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative overflow-hidden py-36 bg-black"
    >
      {/* Animated Background */}
      <motion.div
        className="absolute inset-0 w-full h-[120%] -top-[10%] pointer-events-none"
        style={{
          y: bgY,
          background:
            "radial-gradient(circle at center, rgba(139,0,0,0.2) 0%, rgba(0,0,0,1) 70%)",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/88 pointer-events-none" />

      {/* Red Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at bottom center, rgba(139,0,0,0.25) 0%, transparent 60%)",
        }}
      />

      <div className="relative z-10 container mx-auto px-6">
        {/* Header */}
        <motion.div
          style={{
            y: headerY,
            opacity: headerOp,
          }}
          className="mb-20"
        >
          <div className="flex items-center gap-5 mb-6">
            <div className="w-16 h-px bg-red-600" />

            <span className="text-red-500 tracking-[0.4em] text-xs font-bold uppercase">
              Contact
            </span>
          </div>

          <h2
            className="font-serif leading-none"
            style={{
              fontSize: "clamp(3rem, 9vw, 8rem)",
            }}
          >
            <span className="text-white">
              LOCK ON{" "}
            </span>

            <span
              className="text-transparent"
              style={{
                WebkitTextStroke: "2px #cc0000",
                textShadow:
                  "0 0 30px rgba(204,0,0,0.4)",
              }}
            >
              TARGET
            </span>
          </h2>

          <p className="text-white/40 text-xl mt-4 max-w-2xl font-light">
            Ready to blow up your competition?
            Tell us about your mission.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16">
          {/* FORM */}
          <motion.div
            className="lg:col-span-3"
            initial={{
              opacity: 0,
              x: -60,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              margin: "-80px",
            }}
            transition={{
              duration: 0.9,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-24 border border-white/6 bg-black/50">
                <motion.div
                  initial={{
                    scale: 0,
                    rotate: -30,
                  }}
                  animate={{
                    scale: 1,
                    rotate: 0,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 180,
                    damping: 12,
                  }}
                  className="w-24 h-24 border-2 border-red-600 flex items-center justify-center mb-8 shadow-[0_0_50px_rgba(204,0,0,0.5)]"
                >
                  <svg
                    className="w-12 h-12 text-red-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </motion.div>

                <h3 className="font-serif text-5xl text-white mb-4">
                  Target Acquired
                </h3>

                <p className="text-white/50 text-lg">
                  We'll be in touch within 24
                  hours. Prepare for impact.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-4"
                data-testid="contact-form"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    {
                      name: "name",
                      label: "Your Name",
                      placeholder: "John Doe",
                      type: "text",
                    },
                    {
                      name: "business",
                      label: "Business Name",
                      placeholder: "Acme Corp",
                      type: "text",
                    },
                    {
                      name: "email",
                      label: "Email",
                      placeholder:
                        "you@company.com",
                      type: "email",
                    },
                    {
                      name: "phone",
                      label: "Phone",
                      placeholder:
                        "+1 (555) 000-0000",
                      type: "tel",
                    },
                  ].map((field) => (
                    <div
                      key={field.name}
                      className="flex flex-col gap-2"
                    >
                      <label className="text-xs font-bold tracking-[0.25em] text-white/40 uppercase">
                        {field.label}
                      </label>

                      <input
                        type={field.type}
                        name={field.name}
                        required={
                          field.name !== "phone"
                        }
                        value={
                          (form as any)[field.name]
                        }
                        onChange={handleChange}
                        data-testid={`input-${field.name}`}
                        placeholder={
                          field.placeholder
                        }
                        className="bg-black/60 border border-white/10 text-white px-5 py-4 focus:outline-none focus:border-red-700 focus:shadow-[0_0_15px_rgba(204,0,0,0.2)] placeholder:text-white/20 transition-all duration-300 text-base"
                      />
                    </div>
                  ))}
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold tracking-[0.25em] text-white/40 uppercase">
                    Your Mission
                  </label>

                  <textarea
                    name="message"
                    required
                    rows={6}
                    value={form.message}
                    onChange={handleChange}
                    data-testid="input-message"
                    placeholder="Tell us about your business goals and what you want to dominate..."
                    className="bg-black/60 border border-white/10 text-white px-5 py-4 focus:outline-none focus:border-red-700 focus:shadow-[0_0_15px_rgba(204,0,0,0.2)] placeholder:text-white/20 transition-all duration-300 text-base resize-none"
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{
                    scale: 1.02,
                  }}
                  whileTap={{
                    scale: 0.97,
                  }}
                  data-testid="button-submit"
                  className="group relative w-full py-5 bg-red-700 text-white font-bold uppercase tracking-[0.3em] text-sm overflow-hidden flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(204,0,0,0.3)] hover:shadow-[0_0_60px_rgba(204,0,0,0.6)] transition-shadow duration-400"
                >
                  <div className="absolute inset-0 bg-red-500 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />

                  <Send className="w-5 h-5 relative z-10" />

                  <span className="relative z-10">
                    Fire
                  </span>
                </motion.button>
              </form>
            )}
          </motion.div>

          {/* INFO */}
          <motion.div
            className="lg:col-span-2 flex flex-col justify-between gap-10"
            initial={{
              opacity: 0,
              x: 60,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              margin: "-80px",
            }}
            transition={{
              duration: 0.9,
              delay: 0.15,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <div>
              <h3 className="font-serif text-3xl md:text-4xl text-white mb-2">
                Operations Center
              </h3>

              <p className="text-white/40 text-base mb-10">
                Based in India — striking
                targets across the globe.
              </p>

              <div className="space-y-6">
                {contactItems.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{
                      opacity: 0,
                      x: 30,
                    }}
                    whileInView={{
                      opacity: 1,
                      x: 0,
                    }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: 0.3 + i * 0.1,
                    }}
                    className="flex items-center gap-5 group"
                  >
                    <div className="w-12 h-12 border border-red-900/50 flex items-center justify-center flex-shrink-0 group-hover:border-red-600 group-hover:shadow-[0_0_15px_rgba(204,0,0,0.3)] transition-all duration-400">
                      <item.icon className="w-5 h-5 text-red-600" />
                    </div>

                    <div>
                      <p className="text-white/30 text-xs uppercase tracking-wider">
                        {item.label}
                      </p>

                      <p className="text-white font-medium text-base">
                        {item.value}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Quote */}
            <div className="border border-white/6 bg-black/50 p-8 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-red-950/20 to-transparent pointer-events-none" />

              <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-red-700/60" />

              <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-red-700/60" />

              <p className="relative text-white/50 text-sm leading-relaxed italic">
                "We don't take on projects —
                we take on missions. If
                you're not ready to dominate
                your market, we're not the
                right fit."
              </p>

              <p className="relative text-red-500 text-xs font-bold mt-4 tracking-[0.25em]">
                — TNT 303 COMMAND
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}