import { ReactNode } from "react";
import { FolderGit2 } from "lucide-react";
import { motion } from "motion/react";
import { ProjectItem } from "../../data/portfolio";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { SectionHeading } from "../SectionHeading";

interface ProjectsSectionProps {
  id: string;
  title: string;
  subtitle?: string;
  icon: ReactNode;
  projects: ProjectItem[];
  columns?: 2 | 3;
  withBackground?: boolean;
}

/** Reusable projects showcase grid for Class Projects and Featured Projects. */
export function ProjectsSection({
  id,
  title,
  subtitle,
  icon,
  projects,
  columns = 3,
  withBackground = false,
}: ProjectsSectionProps) {
  const gridColsClass =
    columns === 2
      ? "grid-cols-1 md:grid-cols-2"
      : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";

  return (
    <section
      id={id}
      className={`py-20 px-6 relative ${withBackground ? "bg-white/50" : ""}`}
    >
      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeading title={title} icon={icon} subtitle={subtitle} />

        <div className={`grid ${gridColsClass} gap-8`}>
          {projects.map((project, index) => (
            <motion.div
              key={`${project.title}-${index}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -15 }}
              className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-[#f5ebe0]/50 group"
            >
              <div className="aspect-video overflow-hidden bg-gradient-to-br from-[#f5ebe0] to-[#e3d5ca] relative">
                {project.image ? (
                  <>
                    <ImageWithFallback
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-[#8b7d6b]">
                    <FolderGit2 size={36} className="text-[#c4a57b]" />
                    <span className="text-xs tracking-wide">
                      Project Preview
                    </span>
                  </div>
                )}

                {project.badge && (
                  <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-[#6b5d4f] text-xs font-medium px-3 py-1 rounded-full shadow-sm border border-[#e3d5ca]/40">
                    {project.badge}
                  </span>
                )}
              </div>

              <div className="p-6">
                <h3 className="text-xl mb-3 text-[#4a3f35] group-hover:text-[#c4a57b] transition-colors">
                  {project.title}
                </h3>
                <p className="text-[#8b7d6b] mb-4 text-sm leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <motion.span
                      key={tag}
                      whileHover={{ scale: 1.1 }}
                      className="bg-gradient-to-r from-[#fdfcfb] to-[#f5ebe0] text-[#6b5d4f] px-3 py-1 rounded-full text-xs shadow-sm border border-[#e3d5ca]/30"
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
