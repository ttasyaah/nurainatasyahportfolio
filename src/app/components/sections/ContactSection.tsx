import { Heart, Mail, MapPin, Phone } from "lucide-react";
import { motion } from "motion/react";
import { CONTACT_DATA } from "../../data/portfolio";
import { SectionHeading } from "../SectionHeading";

/** Contact details section. */
export function ContactSection() {
  const contactItems = [
    {
      label: "Email",
      value: CONTACT_DATA.email,
      href: `mailto:${CONTACT_DATA.email}`,
      icon: Mail,
      iconBg: "from-[#f5ebe0] to-[#e3d5ca]",
      iconColor: "text-[#c4a57b]",
    },
    {
      label: "Phone",
      value: CONTACT_DATA.phone,
      href: CONTACT_DATA.phoneHref,
      icon: Phone,
      iconBg: "from-[#e3d5ca] to-[#d6ccc2]",
      iconColor: "text-[#c4a57b]",
    },
    {
      label: "Location",
      value: CONTACT_DATA.location,
      icon: MapPin,
      iconBg: "from-[#d6ccc2] to-[#c4a57b]",
      iconColor: "text-white",
    },
  ];

  return (
    <section id="contact" className="py-20 px-6 bg-white/50 relative">
      <div className="max-w-4xl mx-auto relative z-10">
        <SectionHeading
          title={CONTACT_DATA.heading}
          icon={<Heart size={28} className="text-[#c4a57b]" />}
          subtitle={CONTACT_DATA.intro}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h3 className="text-xl text-[#4a3f35] mb-6">Contact Information</h3>

            {contactItems.map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  whileHover={{
                    x: 5,
                    boxShadow: "0 10px 30px rgba(196, 165, 123, 0.2)",
                  }}
                  className="flex items-start gap-4 bg-white p-5 rounded-2xl shadow-lg border border-[#f5ebe0]/50"
                >
                  <div
                    className={`bg-gradient-to-br ${item.iconBg} p-3 rounded-xl flex-shrink-0`}
                  >
                    <Icon size={24} className={item.iconColor} />
                  </div>
                  <div>
                    <p className="text-sm text-[#8b7d6b] mb-1">{item.label}</p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-[#6b5d4f] hover:text-[#c4a57b] transition-colors"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-[#6b5d4f]">{item.value}</p>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
