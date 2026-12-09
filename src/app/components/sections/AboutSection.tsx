import { Award, Code, Heart, Smile, Users } from "lucide-react";
import { motion } from "motion/react";
import { ABOUT_DATA } from "../../data/portfolio";
import { SectionHeading } from "../SectionHeading";

const HIGHLIGHT_ICONS = {
  award: Award,
  users: Users,
  code: Code,
};

const HIGHLIGHT_GRADIENTS = [
  "from-[#f5ebe0] to-[#edede9]",
  "from-[#edede9] to-[#e3d5ca]",
  "from-[#e3d5ca] to-[#d6ccc2]",
];

/** About Me section with personal bio and core personal strength badges. */
export function AboutSection() {
  return (
    <section id="about" className="py-20 px-6 relative">
      <div className="max-w-4xl mx-auto relative z-10">
        <SectionHeading
          title={ABOUT_DATA.heading}
          icon={<Smile size={28} className="text-[#c4a57b]" />}
          trailingIcon={<Heart size={28} className="text-[#c4a57b]" />}
          className="mb-8"
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-xl border border-[#f5ebe0]/50"
        >
          <p className="text-lg text-[#6b5d4f] leading-relaxed mb-6">
            {ABOUT_DATA.description}
          </p>

          <div className="flex flex-wrap gap-4 mt-8">
            {ABOUT_DATA.highlights.map((item, index) => {
              const Icon = HIGHLIGHT_ICONS[item.icon];
              const gradient =
                HIGHLIGHT_GRADIENTS[index % HIGHLIGHT_GRADIENTS.length];

              return (
                <motion.div
                  key={item.label}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className={`flex items-center gap-2 bg-gradient-to-r ${gradient} px-5 py-3 rounded-full shadow-sm`}
                >
                  <Icon size={20} className="text-[#c4a57b]" />
                  <span className="text-[#6b5d4f]">{item.label}</span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
