"use client";
import { Github, Link as LinkIcon, CalendarClock, Users, Tag, ChevronRight, Info } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import SpotlightCard from "@/components/SpotlightCard";
import { slugify } from "@/utils/slugify";

export default function ProjectCard({ project }: { project: any }) {
  const [isHovered, setIsHovered] = useState(false);
  const { language, t, getLocalizedValue } = useLanguage();

  // Placeholder image nếu không có hình ảnh dự án
  const placeholderImage = "/images/project-placeholder.svg";
  const projectSlug = slugify(project.title.en);
  
  return (
    <SpotlightCard className="h-full flex flex-col">
      <motion.article 
        className="overflow-hidden transition-all duration-300 h-full flex flex-col"
        whileHover={{ y: -4 }}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <Link href={`/projects/${projectSlug}`} className="block relative w-full aspect-[16/9] bg-neutral-800/50 overflow-hidden cursor-pointer">
          <motion.div
            animate={{ scale: isHovered ? 1.05 : 1 }}
            transition={{ duration: 0.5 }}
            className="h-full w-full"
          >
            <Image 
              src={project.image || placeholderImage} 
              alt={getLocalizedValue(project.title)} 
              fill 
              sizes="(max-width: 768px) 100vw, 50vw" 
              className="object-cover transition-transform duration-500" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/90 via-neutral-900/50 to-transparent" />
            
            {/* Project category badge */}
            {project.category && (
              <div className="absolute top-4 right-4 z-10">
                <motion.span 
                  className="text-xs px-2 py-1 rounded-full bg-purple-500/20 border border-purple-500/30 text-purple-300 backdrop-blur-sm font-semibold"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <Tag size={10} className="inline mr-1" /> {project.category}
                </motion.span>
              </div>
            )}
            
            {/* Project title overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
              <h3 className="text-xl font-semibold text-white group-hover:text-purple-300 transition-colors">
                {getLocalizedValue(project.title)}
              </h3>
              {project.role && (
                <p className="text-sm text-purple-300 mt-1">{getLocalizedValue(project.role)}</p>
              )}
            </div>
          </motion.div>
        </Link>
        
        <div className="p-6 space-y-4 flex-grow flex flex-col">
          <p className="text-neutral-300 flex-grow text-sm leading-relaxed">{getLocalizedValue(project.description)}</p>
          
          {/* Project highlights */}
          {project.highlights && project.highlights.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-xs font-mono uppercase tracking-wider text-purple-400 font-semibold">Highlights:</h4>
              <ul className="grid grid-cols-2 gap-2">
                {project.highlights.slice(0, 2).map((highlight: any, i: number) => (
                  <motion.li 
                    key={i} 
                    className="text-xs flex items-start gap-1 text-neutral-400"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <ChevronRight size={12} className="mt-1 text-purple-400 flex-shrink-0" />
                    <span className="truncate">{typeof highlight === 'object' ? getLocalizedValue(highlight) : highlight}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          )}
          
          <motion.ul 
            className="flex flex-wrap gap-2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ staggerChildren: 0.1 }}
            viewport={{ once: true }}
          >
            {project.tech?.slice(0, 4).map((tech: string, i: number) => (
              <motion.li 
                key={i} 
                className="text-[11px] bg-white/[0.02] px-2 py-1 rounded-md border border-white/[0.05] hover:border-purple-500/40 hover:bg-purple-500/10 hover:text-purple-300 transition-colors"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                viewport={{ once: true }}
              >
                {tech}
              </motion.li>
            ))}
          </motion.ul>
          
          <div className="flex items-center gap-4 text-xs text-neutral-400 border-t border-white/[0.04] pt-3">
            {project.year && (
              <span className="inline-flex items-center gap-1">
                <CalendarClock size={14} className="text-purple-400"/> {project.year}
              </span>
            )}
            {project.team && (
              <span className="inline-flex items-center gap-1">
                <Users size={14} className="text-purple-400"/> {getLocalizedValue(project.team)}
              </span>
            )}
          </div>
          
          <div className="pt-2 flex flex-wrap gap-2">
            <Link 
              href={`/projects/${projectSlug}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-500/10 border border-purple-500/20 hover:bg-purple-500/20 text-purple-300 text-xs font-semibold transition-colors"
            >
              <Info size={14} /> {language === "vi" ? "Chi tiết" : "Details"}
            </Link>
            {project.github && (
              <motion.a 
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.05] hover:bg-white/[0.08] hover:text-white text-xs font-semibold transition-colors"
                href={project.github} 
                target="_blank" 
                rel="noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Github size={14} className="text-neutral-300"/> {t("common.sourceCode")}
              </motion.a>
            )}
            {project.link && (
              <motion.a 
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold transition-colors shadow-lg shadow-purple-600/15"
                href={project.link} 
                target="_blank" 
                rel="noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <LinkIcon size={14} className="text-purple-300"/> {t("common.liveDemo")}
              </motion.a>
            )}
          </div>
        </div>
      </motion.article>
    </SpotlightCard>
  );
}