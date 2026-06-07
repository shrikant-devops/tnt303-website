import { FaXTwitter, FaLinkedin } from "react-icons/fa6";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/6 bg-[#020202] py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-white/25 text-xs tracking-wide">
          &copy; 2026 TNT 303. Engineered for Impact.
        </p>
        <div className="flex items-center gap-6">
          <a href="#" aria-label="LinkedIn" data-testid="link-social-linkedin"
            className="text-white/30 hover:text-white transition-colors duration-200">
            <FaLinkedin className="w-4 h-4" />
          </a>
          <a href="#" aria-label="X / Twitter" data-testid="link-social-twitter"
            className="text-white/30 hover:text-white transition-colors duration-200">
            <FaXTwitter className="w-4 h-4" />
          </a>
          <span className="text-white/10">|</span>
          <a href="#" className="text-white/25 hover:text-white/60 text-xs tracking-wider transition-colors duration-200">Privacy</a>
          <a href="#" className="text-white/25 hover:text-white/60 text-xs tracking-wider transition-colors duration-200">Terms</a>
        </div>
      </div>
    </footer>
  );
}
