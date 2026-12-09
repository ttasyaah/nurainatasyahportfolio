import { Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { NAV_LINKS, SITE_INFO } from "../../data/portfolio";

/** Fixed top navigation bar with smooth section anchor links. */
export function Navbar() {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 bg-white/70 backdrop-blur-lg z-50 border-b border-[#f5ebe0]/50"
    >
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <motion.div
            className="text-[#6b5d4f] font-semibold flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
          >
            <Sparkles size={18} className="text-[#c4a57b]" />
            {SITE_INFO.brandName}
          </motion.div>

          <div className="hidden md:flex gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[#8b7d6b] hover:text-[#6b5d4f] transition-all hover:scale-105"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
