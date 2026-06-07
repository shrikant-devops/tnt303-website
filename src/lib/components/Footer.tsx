import { motion } from "framer-motion";
import logoSrc from "@assets/WhatsApp_Image_2026-06-03_at_23.59.40_1780545989832.jpeg";
import { FaXTwitter, FaInstagram, FaLinkedin } from "react-icons/fa6";

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Results", href: "#results" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  { icon: FaXTwitter, href: "#", label: "X / Twitter" },
  { icon: FaInstagram, href: "#", label: "Instagram" },
  { icon: FaLinkedin, href: "#", label: "LinkedIn" },
];

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/6 bg-[#020202] py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-14 mb-14">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-4 mb-5">
              <img
                src={logoSrc}
                alt="TNT 303 Logo"
                className="w-14 h-14 object-cover"
              />
              <div>
                <div className="font-serif text-2xl text-white leading-none">TNT 303</div>
                <div className="text-red-600 text-xs tracking-[0.25em] uppercase mt-1">Three Not Three</div>
              </div>
            </div>
            <p className="text-white/30 text-sm leading-relaxed max-w-xs">
              Precision Marketing. Maximum Impact.<br />
              Built for businesses that refuse to lose.
            </p>
            <div className="flex gap-3 mt-7">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  whileHover={{ scale: 1.15, y: -2 }}
                  data-testid={`link-social-${label.toLowerCase().replace(/[\s/]+/g, "-")}`}
                  className="w-9 h-9 border border-white/10 flex items-center justify-center
                    text-white/40 hover:border-red-700/60 hover:text-red-500
                    hover:shadow-[0_0_10px_rgba(204,0,0,0.25)] transition-all duration-300"
                >
                  <Icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold text-white/50 tracking-[0.35em] uppercase mb-6">
              Navigation
            </h4>
            <ul className="space-y-3">
              {navLinks.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    data-testid={`link-footer-${label.toLowerCase()}`}
                    className="text-white/40 hover:text-white text-sm flex items-center gap-3 group transition-colors duration-200"
                  >
                    <span className="w-0 h-px bg-red-600 group-hover:w-5 transition-all duration-300" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs font-bold text-white/50 tracking-[0.35em] uppercase mb-6">
              Services
            </h4>
            <ul className="space-y-3">
              {["Website Creation", "Digital Marketing", "Live Server Management", "Brand Strategy"].map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    className="text-white/40 hover:text-white text-sm flex items-center gap-3 group transition-colors duration-200"
                  >
                    <span className="w-0 h-px bg-red-600 group-hover:w-5 transition-all duration-300" />
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/25 text-xs tracking-wide">
            &copy; 2026 TNT 303 — Three Not Three Marketing Agency. All Rights Reserved.
          </p>
          <p className="text-white/20 text-xs tracking-[0.25em] uppercase">
            Precision · Impact · Dominance
          </p>
        </div>
      </div>
    </footer>
  );
}
