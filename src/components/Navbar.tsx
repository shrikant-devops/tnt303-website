import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "wouter";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/#services" },
  { name: "About", href: "/#about" },
  { name: "Command Center", href: "/command-center" },
  { name: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    if (href.startsWith("/#")) {
      if (location !== "/") {
        window.location.href = href;
      } else {
        const id = href.replace("/#", "");
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
          scrolled
            ? "bg-black/85 backdrop-blur-md border-b border-red-900/40 shadow-[0_4px_30px_rgba(0,0,0,0.6)]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = link.href === location || (link.href === "/command-center" && location === "/command-center");
              return link.href.startsWith("/#") ? (
                <button
                  key={link.name}
                  onClick={() => handleNav(link.href)}
                  data-testid={`link-nav-${link.name.toLowerCase().replace(/\s/g, "-")}`}
                  className={`text-xs font-bold tracking-[0.25em] uppercase relative transition-colors duration-200
                    after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-px
                    after:bg-red-600 hover:after:w-full after:transition-all after:duration-300
                    ${isActive ? "text-white" : "text-white/45 hover:text-white"}`}
                >
                  {link.name}
                </button>
              ) : (
                <Link
                  key={link.name}
                  href={link.href}
                  data-testid={`link-nav-${link.name.toLowerCase().replace(/\s/g, "-")}`}
                  className={`text-xs font-bold tracking-[0.25em] uppercase relative transition-colors duration-200
                    after:content-[''] after:absolute after:-bottom-1 after:left-0 after:h-px after:bg-red-600
                    after:transition-all after:duration-300
                    ${isActive ? "text-white after:w-full" : "text-white/45 hover:text-white after:w-0 hover:after:w-full"}`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          <motion.a
            href="/#contact"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            data-testid="button-nav-cta"
            className="hidden md:flex items-center px-7 py-2.5 bg-red-700/90 text-white font-bold
              uppercase tracking-[0.2em] text-xs
              shadow-[0_0_20px_rgba(204,0,0,0.3)] hover:shadow-[0_0_35px_rgba(204,0,0,0.6)]
              transition-shadow duration-300"
          >
            Engage
          </motion.a>

          <button
            className="md:hidden text-white/70 hover:text-white transition-colors"
            onClick={() => setMenuOpen((v) => !v)}
            data-testid="button-mobile-menu"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-black/97 backdrop-blur-md flex flex-col items-center justify-center gap-7"
          >
            {navLinks.map((link, i) => (
              <motion.div key={link.name} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.07 }}>
                {link.href.startsWith("/#") ? (
                  <button onClick={() => handleNav(link.href)}
                    className="font-serif text-4xl text-white hover:text-red-500 transition-colors duration-200">
                    {link.name}
                  </button>
                ) : (
                  <Link href={link.href} onClick={() => setMenuOpen(false)}
                    className="font-serif text-4xl text-white hover:text-red-500 transition-colors duration-200">
                    {link.name}
                  </Link>
                )}
              </motion.div>
            ))}
            <motion.a href="/#contact" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
              onClick={() => setMenuOpen(false)}
              className="mt-4 px-10 py-4 bg-red-700 text-white font-bold uppercase tracking-[0.2em] text-sm">
              Engage
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
