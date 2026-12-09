import { Award, GraduationCap, Star, Users } from "lucide-react";
import { motion } from "motion/react";
import { ACTIVITIES_DATA, EDUCATION_DATA } from "../../data/portfolio";
import { SectionHeading } from "../SectionHeading";

const ACHIEVEMENT_ICONS = {
  award: Award,
  star: Star,
};

const ACTIVITY_GRADIENTS = [
  "from-[#fdfcfb] to-[#f5ebe0]",
  "from-[#f5ebe0] to-[#e3d5ca]",
];

/** Education and Co-curricular activities section. */
export function EducationSection() {
  return (
    <section id="education" className="py-20 px-6 relative">
      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeading
          title="Education & Activities"
          icon={<GraduationCap size={28} className="text-[#c4a57b]" />}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Education Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            whileHover={{
              y: -10,
              boxShadow: "0 20px 40px rgba(196, 165, 123, 0.2)",
            }}
            className="bg-white rounded-3xl p-8 shadow-lg border border-[#f5ebe0]/50"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="bg-gradient-to-br from-[#f5ebe0] to-[#e3d5ca] p-4 rounded-2xl">
                <GraduationCap size={32} className="text-[#c4a57b]" />
              </div>
              <div>
                <h3 className="text-2xl mb-2 text-[#4a3f35]">
                  {EDUCATION_DATA.heading}
                </h3>
                <p className="text-[#8b7d6b]">{EDUCATION_DATA.subtitle}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-gradient-to-r from-[#fdfcfb] to-[#f5ebe0] p-6 rounded-2xl">
                <h4 className="text-lg text-[#4a3f35] mb-1">
                  {EDUCATION_DATA.degree}
                </h4>
                <p className="text-[#8b7d6b] mb-1">{EDUCATION_DATA.major}</p>
                <p className="text-[#a39485] text-sm mb-3">
                  {EDUCATION_DATA.institution}
                </p>

                <div className="flex flex-wrap gap-3 text-sm">
                  {EDUCATION_DATA.achievements.map((item) => {
                    const Icon = ACHIEVEMENT_ICONS[item.icon];
                    return (
                      <motion.div
                        key={item.label}
                        whileHover={{ scale: 1.05 }}
                        className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm"
                      >
                        <Icon size={16} className="text-[#c4a57b]" />
                        <span className="text-[#6b5d4f]">{item.label}</span>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Co-curricular Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            whileHover={{
              y: -10,
              boxShadow: "0 20px 40px rgba(196, 165, 123, 0.2)",
            }}
            className="bg-white rounded-3xl p-8 shadow-lg border border-[#f5ebe0]/50"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="bg-gradient-to-br from-[#e3d5ca] to-[#d6ccc2] p-4 rounded-2xl">
                <Users size={32} className="text-[#c4a57b]" />
              </div>
              <div>
                <h3 className="text-2xl mb-2 text-[#4a3f35]">
                  {ACTIVITIES_DATA.heading}
                </h3>
                <p className="text-[#8b7d6b]">{ACTIVITIES_DATA.subtitle}</p>
              </div>
            </div>

            <div className="space-y-4">
              {ACTIVITIES_DATA.items.map((activity, index) => {
                const gradient =
                  ACTIVITY_GRADIENTS[index % ACTIVITY_GRADIENTS.length];
                return (
                  <motion.div
                    key={activity.role}
                    whileHover={{ x: 5 }}
                    className={`flex items-start gap-4 bg-gradient-to-r ${gradient} p-5 rounded-2xl`}
                  >
                    <div className="w-3 h-3 rounded-full bg-gradient-to-br from-[#c4a57b] to-[#b8a394] mt-2 flex-shrink-0" />
                    <div>
                      <h4 className="text-lg text-[#4a3f35] mb-1">
                        {activity.role}
                      </h4>
                      <p className="text-[#8b7d6b]">{activity.organization}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
