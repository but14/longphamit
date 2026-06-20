"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Github, 
  Link as LinkIcon, 
  ChevronLeft,
  ChevronRight, 
  Send, 
  CheckCircle2, 
  Tag,
  Calendar,
  Users,
  Briefcase,
  Layers,
  Laptop,
  ArrowUpRight,
  Info
} from "lucide-react";
import projectsData from "@/data/projects.json";
import { useLanguage } from "@/contexts/LanguageContext";
import SpotlightCard from "@/components/SpotlightCard";
import { slugify } from "@/utils/slugify";
import Link from "next/link";
import Image from "next/image";

interface PageProps {
  params: {
    slug: string;
  };
}

export default function ProjectDetail({ params }: PageProps) {
  const { language, getLocalizedValue } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const [project, setProject] = useState<any>(null);
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Find project by slugifying English title
    const foundProject = projectsData.find(
      (p) => slugify(p.title.en) === params.slug
    );
    setProject(foundProject || null);
  }, [params.slug]);

  if (!mounted) return null;

  if (!project) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center gap-6">
        <h2 className="text-2xl font-bold text-white">
          {language === "vi" ? "Không tìm thấy dự án" : "Project not found"}
        </h2>
        <Link 
          href="/projects" 
          className="px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-sm font-semibold transition-all inline-flex items-center gap-2"
        >
          <ChevronLeft size={16} /> {language === "vi" ? "Quay lại danh sách" : "Back to projects"}
        </Link>
      </div>
    );
  }

  const projectTitle = getLocalizedValue(project.title);
  const projectDesc = getLocalizedValue(project.description);
  const projectRole = getLocalizedValue(project.role);
  const projectTeam = getLocalizedValue(project.team);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formState.name && formState.email && formState.message) {
      setFormSubmitted(true);
      setTimeout(() => {
        setFormSubmitted(false);
        setFormState({ name: "", email: "", message: "" });
      }, 5000);
    }
  };

  return (
    <div className="relative min-h-screen text-neutral-200 py-2 w-full max-w-full z-10">
      
      {/* Background ambient light effects */}
      <div className="absolute top-[20%] left-[10%] w-[30vw] h-[30vw] bg-purple-500/10 rounded-full blur-[120px] pointer-events-none animate-float z-0" />
      <div className="absolute bottom-[20%] right-[10%] w-[35vw] h-[35vw] bg-indigo-500/10 rounded-full blur-[140px] pointer-events-none animate-float-delayed z-0" />

      {/* Grid container for 3 Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10">
        
        {/* ========================================================
            COLUMN 1: LEFT SIDEBAR (Span 3/12)
           ======================================================== */}
        <div className="lg:col-span-3 flex flex-col gap-6">
          
          {/* Brand/Navigation Card */}
          <SpotlightCard className="p-6 flex flex-col justify-between h-[200px]">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Link 
                  href="/projects" 
                  className="flex items-center gap-1 text-xs text-neutral-400 hover:text-purple-400 transition-colors"
                >
                  <ChevronLeft size={14} /> {language === "vi" ? "Dự án" : "Projects"}
                </Link>
              </div>
              <h1 className="text-xl font-bold text-white tracking-tight leading-snug mb-1">
                {projectTitle}
              </h1>
              <p className="text-xs font-mono text-purple-400 font-semibold uppercase tracking-wider">
                {project.category}
              </p>
            </div>
            
            <div className="flex gap-2">
              {project.github && (
                <a 
                  href={project.github} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.05] hover:bg-purple-500/10 hover:border-purple-500/40 hover:text-white transition-all duration-300"
                >
                  <Github size={18} />
                </a>
              )}
              {project.link && (
                <a 
                  href={project.link} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.05] hover:bg-purple-500/10 hover:border-purple-500/40 hover:text-white transition-all duration-300"
                >
                  <LinkIcon size={18} />
                </a>
              )}
            </div>
          </SpotlightCard>

          {/* Project Info Columns */}
          <SpotlightCard className="p-6 flex-1 flex flex-col justify-between gap-6">
            <div>
              <h2 className="text-xs font-mono tracking-wider text-purple-400 mb-6 uppercase">
                {language === "vi" ? "THÔNG TIN DỰ ÁN" : "PROJECT DETAILS"}
              </h2>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400">
                    <Tag size={16} />
                  </div>
                  <div>
                    <h3 className="text-xs font-mono text-neutral-400 uppercase">{language === "vi" ? "Phân loại" : "Category"}</h3>
                    <p className="text-sm font-semibold text-white mt-0.5">{project.category}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400">
                    <Briefcase size={16} />
                  </div>
                  <div>
                    <h3 className="text-xs font-mono text-neutral-400 uppercase">{language === "vi" ? "Vai trò" : "Role"}</h3>
                    <p className="text-sm font-semibold text-white mt-0.5">{projectRole}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400">
                    <Users size={16} />
                  </div>
                  <div>
                    <h3 className="text-xs font-mono text-neutral-400 uppercase">{language === "vi" ? "Thành viên" : "Team"}</h3>
                    <p className="text-sm font-semibold text-white mt-0.5">{projectTeam}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400">
                    <Calendar size={16} />
                  </div>
                  <div>
                    <h3 className="text-xs font-mono text-neutral-400 uppercase">{language === "vi" ? "Thời gian" : "Timeline"}</h3>
                    <p className="text-sm font-semibold text-white mt-0.5">{project.year}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-white/[0.04] text-xs text-neutral-500 font-mono">
              ⚡ Ambient Glowing Details
            </div>
          </SpotlightCard>

        </div>

        {/* ========================================================
            COLUMN 2: MIDDLE MAIN CONTENT (Span 5/12)
           ======================================================== */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          {/* Mini Navbar */}
          <SpotlightCard className="p-3 flex items-center justify-between">
            <div className="flex items-center gap-1">
              <Link href="/" className="px-3 py-1.5 rounded-lg text-xs font-medium text-neutral-400 hover:text-white hover:bg-white/[0.03] transition-colors">
                Home
              </Link>
              <Link href="/projects" className="px-3 py-1.5 rounded-lg text-xs font-medium bg-purple-500/10 text-purple-300 border border-purple-500/20">
                Projects
              </Link>
            </div>

            <Link href="/projects" className="text-xs text-neutral-400 hover:text-white inline-flex items-center gap-1">
              <ChevronLeft size={14} /> {language === "vi" ? "Quay lại" : "Back"}
            </Link>
          </SpotlightCard>

          {/* Project Hero Card */}
          <SpotlightCard className="p-6 relative">
            <div className="flex flex-col gap-6">
              {/* Thumbnail Container */}
              <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden border border-white/[0.06] bg-neutral-900">
                <Image 
                  src={project.image || "/images/project-placeholder.svg"} 
                  alt={projectTitle}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="space-y-4">
                <div>
                  <h2 className="text-2xl font-extrabold text-white tracking-tight mt-1">
                    {projectTitle}
                  </h2>
                  <p className="text-sm font-medium text-purple-400 mt-1">{projectRole} — {project.year}</p>
                </div>

                <p className="text-xs md:text-sm text-neutral-300 leading-relaxed">
                  {projectDesc}
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  {project.link && (
                    <a 
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2 rounded-xl bg-purple-600 text-white text-xs font-semibold hover:bg-purple-500 transition-all duration-300 shadow-lg shadow-purple-600/20 inline-flex items-center gap-1.5"
                    >
                      <LinkIcon size={14} /> {language === "vi" ? "Xem thực tế" : "Live Demo"}
                    </a>
                  )}
                  {project.github && (
                    <a 
                      href={project.github} 
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2 rounded-xl bg-white/[0.03] border border-white/[0.06] text-neutral-300 text-xs font-semibold hover:bg-white/[0.06] hover:text-white transition-all duration-300 inline-flex items-center gap-1.5"
                    >
                      <Github size={14} /> {language === "vi" ? "Mã nguồn" : "Source Code"}
                    </a>
                  )}
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* Project Highlights / Key Achievements */}
          {project.highlights && project.highlights.length > 0 && (
            <SpotlightCard className="p-6">
              <h2 className="text-sm font-mono tracking-wider text-purple-400 uppercase font-semibold mb-4">
                {language === "vi" ? "Điểm nổi bật & Thành tựu" : "Highlights & Achievements"}
              </h2>

              <ul className="space-y-3">
                {project.highlights.map((highlight: any, idx: number) => (
                  <motion.li 
                    key={idx}
                    className="flex items-start gap-3 text-xs md:text-sm text-neutral-300"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <CheckCircle2 size={16} className="text-purple-400 flex-shrink-0 mt-0.5" />
                    <span>{typeof highlight === 'object' ? getLocalizedValue(highlight) : highlight}</span>
                  </motion.li>
                ))}
              </ul>
            </SpotlightCard>
          )}

        </div>

        {/* ========================================================
            COLUMN 3: RIGHT SIDEBAR (Span 4/12)
           ======================================================== */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Tech Stack List */}
          <SpotlightCard className="p-6">
            <h2 className="text-xs font-mono tracking-wider text-purple-400 mb-6 uppercase font-semibold">
              {language === "vi" ? "Công nghệ sử dụng" : "Technologies Used"}
            </h2>

            <div className="grid grid-cols-2 gap-3">
              {project.tech?.map((tech: string, idx: number) => (
                <div 
                  key={idx} 
                  className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.04] hover:bg-purple-500/10 hover:border-purple-500/30 transition-all duration-300"
                >
                  <div className="font-semibold text-xs text-white truncate">{tech}</div>
                </div>
              ))}
            </div>
          </SpotlightCard>

          {/* Connect / Inquiry Card */}
          <SpotlightCard className="p-6">
            <h2 className="text-xs font-mono tracking-wider text-purple-400 mb-4 uppercase font-semibold">
              {language === "vi" ? "Hợp tác về dự án này?" : "Inquire about this project?"}
            </h2>

            <AnimatePresence mode="wait">
              {formSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="py-8 flex flex-col items-center justify-center text-center gap-3 text-emerald-400"
                >
                  <CheckCircle2 size={40} className="animate-bounce" />
                  <span className="text-sm font-semibold">
                    {language === "vi" ? "Tin nhắn đã được gửi thành công!" : "Message sent successfully!"}
                  </span>
                </motion.div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div>
                    <input 
                      type="text" 
                      placeholder={language === "vi" ? "Họ và tên" : "Your Name"} 
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      required
                      className="w-full bg-white/[0.02] border border-white/[0.06] focus:border-purple-500 focus:bg-white/[0.04] outline-none rounded-xl px-4 py-2.5 text-xs text-white transition-all placeholder-neutral-500"
                    />
                  </div>
                  <div>
                    <input 
                      type="email" 
                      placeholder={language === "vi" ? "Địa chỉ email" : "Your Email"} 
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      required
                      className="w-full bg-white/[0.02] border border-white/[0.06] focus:border-purple-500 focus:bg-white/[0.04] outline-none rounded-xl px-4 py-2.5 text-xs text-white transition-all placeholder-neutral-500"
                    />
                  </div>
                  <div>
                    <textarea 
                      placeholder={language === "vi" ? "Nội dung tin nhắn hỏi về dự án..." : "Message regarding this project..."} 
                      rows={3}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      required
                      className="w-full bg-white/[0.02] border border-white/[0.06] focus:border-purple-500 focus:bg-white/[0.04] outline-none rounded-xl px-4 py-2.5 text-xs text-white transition-all placeholder-neutral-500 resize-none"
                    />
                  </div>
                  <button 
                    type="submit" 
                    className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold transition-all shadow-lg shadow-purple-600/10 flex items-center justify-center gap-1.5"
                  >
                    <Send size={12} /> {language === "vi" ? "Gửi yêu cầu" : "Send Inquiry"}
                  </button>
                </form>
              )}
            </AnimatePresence>
          </SpotlightCard>

          {/* Integrated Bento Footer Card */}
          <SpotlightCard className="p-6 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <span className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase">Pham Nguyen Hoang Long</span>
              <p className="text-xs text-neutral-400 leading-relaxed">
                {language === "vi" ? "Xây dựng các giải pháp kỹ thuật số bền vững và hiệu năng cao." : "Building robust, scalable, and high-performance digital solutions."}
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-white/[0.04] text-[10px] text-neutral-500 font-mono">
              <span>© {new Date().getFullYear()} {language === "vi" ? "Phạm Nguyễn Hoàng Long" : "All rights reserved"}</span>
              <div className="flex gap-3">
                <Link href="/projects" className="hover:text-purple-400 transition-colors">Projects</Link>
                <a href="#" className="hover:text-purple-400 transition-colors">Top</a>
              </div>
            </div>
          </SpotlightCard>

        </div>

      </div>

    </div>
  );
}
