import { Briefcase, Heart, Mail, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { SITE_INFO } from "../../data/portfolio";

/** Site footer with brand mark, tagline, and copyright notice. */
export function Footer() {
  const footerIcons = [
    { icon: Mail, rotate: 10, key: "mail" },
    { icon: Briefcase, rotate: -10, key: "briefcase" },
    { icon: Heart, rotate: 10, key: "heart" },
  ];

  return (
    <footer className="relative bg-gradient-to-br from-[#f5ebe0] via-[#edede9] to-[#e3d5ca] py-12 px-6 border-t border-[#d6ccc2]/30">
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles size={24} className="text-[#c4a57b]" />
            <p className="text-2xl text-[#4a3f35]">{SITE_INFO.brandName}</p>
            <Heart size={24} className="text-[#c4a57b]" />
          </div>

          <p className="text-[#8b7d6b] mb-6">{SITE_INFO.footerTagline}</p>

          <div className="flex justify-center gap-4 mb-6">
            {footerIcons.map(({ icon: Icon, rotate, key }) => (
              <motion.div
                key={key}
                whileHover={{ scale: 1.2, rotate }}
                className="bg-white p-3 rounded-full shadow-md cursor-pointer"
              >
                <Icon size={20} className="text-[#c4a57b]" />
              </motion.div>
            ))}
          </div>

          <p className="text-sm text-[#a39485]">{SITE_INFO.copyright}</p>
        </motion.div>
      </div>
    </footer>
  );
}
