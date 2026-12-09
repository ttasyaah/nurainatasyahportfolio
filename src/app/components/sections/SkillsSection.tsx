import { Code, Database, Film, Layers, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { SKILL_CATEGORIES, SkillIconKey } from "../../data/portfolio";
import { SectionHeading } from "../SectionHeading";

const SKILL_ICON_MAP: Record<SkillIconKey, typeof Code> = {
  code: Code,
  database: Database,
  layers: Layers,
  film: Film,
};

/** Skills & Tools grid rendered from SKILL_CATEGORIES in portfolio data. */
export function SkillsSection() {
  return (
    <section id="skills" className="py-20 px-6 bg-white/50">
      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeading
          title="Skills & Tools"
          icon={<Sparkles size={28} className="text-[#c4a57b]" />}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = SKILL_ICON_MAP[category.icon];

            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{
                  y: -10,
                  boxShadow: "0 20px 40px rgba(196, 165, 123, 0.2)",
                }}
                className="bg-white rounded-2xl p-6 shadow-lg border border-[#f5ebe0]/50 hover:border-[#c4a57b]/30 transition-all"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-gradient-to-br from-[#f5ebe0] to-[#e3d5ca] p-3 rounded-xl">
                    <Icon size={24} className="text-[#c4a57b]" />
                  </div>
                  <h3 className="text-xl text-[#4a3f35]">{category.title}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ scale: 1.1 }}
                      className="bg-gradient-to-r from-[#fdfcfb] to-[#f5ebe0] text-[#6b5d4f] px-4 py-2 rounded-full text-sm shadow-sm border border-[#e3d5ca]/30"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
