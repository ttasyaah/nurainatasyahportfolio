import { ReactNode } from "react";
import { motion } from "motion/react";

interface SectionHeadingProps {
  title: string;
  icon: ReactNode;
  trailingIcon?: ReactNode;
  subtitle?: string;
  className?: string;
}

/** Shared animated heading used across portfolio sections. */
export function SectionHeading({
  title,
  icon,
  trailingIcon,
  subtitle,
  className = "mb-12",
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div
        className={`flex items-center justify-center gap-2 ${subtitle ? "mb-4" : className}`}
      >
        {icon}
        <h2 className="text-3xl md:text-4xl text-[#4a3f35] text-center">
          {title}
        </h2>
        {trailingIcon}
      </div>
      {subtitle && (
        <p className="text-center text-[#8b7d6b] mb-12">{subtitle}</p>
      )}
    </motion.div>
  );
}
