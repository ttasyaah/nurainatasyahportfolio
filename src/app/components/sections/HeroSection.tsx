import { ChevronRight, Coffee, Sparkles, Star } from "lucide-react";
import { motion } from "motion/react";
import { HERO_DATA } from "../../data/portfolio";

/** Hero banner with profile image, introduction, CTA button, and role badges. */
export function HeroSection() {
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative pt-32 pb-20 px-6">
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", duration: 1 }}
          className="mb-8"
        >
          <div className="w-28 h-28 rounded-full bg-gradient-to-br from-[#f5ebe0] via-[#e3d5ca] to-[#c4a57b] mx-auto mb-6 flex items-center justify-center shadow-lg relative">
            <div className="absolute inset-1 rounded-full bg-white flex items-center justify-center">
              <img
                src={HERO_DATA.profileImage}
                alt="Profile"
                className="w-24 h-24 rounded-full object-cover"
              />
            </div>
            <div className="absolute -top-2 -right-2 bg-[#c4a57b] rounded-full p-2">
              <Sparkles size={16} className="text-white" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h1 className="text-4xl md:text-6xl mb-4 text-[#4a3f35] tracking-tight">
            {HERO_DATA.name}
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex items-center justify-center gap-2 mb-6"
        >
          <Coffee size={20} className="text-[#c4a57b]" />
          <p className="text-xl md:text-2xl text-[#8b7d6b]">{HERO_DATA.role}</p>
          <Star size={20} className="text-[#c4a57b]" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-lg text-[#a39485] mb-8 max-w-2xl mx-auto leading-relaxed"
        >
          {HERO_DATA.summary}
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          whileHover={{
            scale: 1.05,
            boxShadow: "0 10px 30px rgba(196, 165, 123, 0.3)",
          }}
          whileTap={{ scale: 0.95 }}
          onClick={scrollToProjects}
          className="bg-gradient-to-r from-[#c4a57b] to-[#b8a394] text-white px-10 py-4 rounded-full hover:from-[#b8a394] hover:to-[#c4a57b] transition-all shadow-lg inline-flex items-center gap-2"
        >
          {HERO_DATA.ctaLabel}
          <ChevronRight size={20} />
        </motion.button>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-12 flex flex-wrap justify-center gap-4"
        >
          {HERO_DATA.badges.map((badge) => (
            <div
              key={badge}
              className="bg-white/60 backdrop-blur-sm px-6 py-3 rounded-full shadow-sm border border-[#f5ebe0]"
            >
              <p className="text-sm text-[#8b7d6b]">{badge}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
