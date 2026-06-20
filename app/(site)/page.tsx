"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Github, 
  Linkedin, 
  Mail, 
  Code, 
  Server, 
  Database, 
  Cloud, 
  Puzzle,
  ChevronRight, 
  Download, 
  Send, 
  CheckCircle2, 
  Sparkles,
  ArrowUpRight,
  ExternalLink,
  Laptop,
  Briefcase,
  Layers,
  Cpu,
  GraduationCap
} from "lucide-react";
import profile from "@/data/profile.json";
import projectsData from "@/data/projects.json";
import { useLanguage } from "@/contexts/LanguageContext";
import SpotlightCard from "@/components/SpotlightCard";

const translations = {
  vi: {
    hero: {
      greeting: "Xin chào, tôi là",
      role: "Kỹ sư Phần mềm & Chuyên gia Tích hợp ERP",
      available: "Sẵn sàng cho dự án freelance",
      about: "Là một Kỹ sư phần mềm Fullstack, tôi đam mê dùng công nghệ giải quyết các bài toán thực tế của doanh nghiệp. Chuyên thiết kế hệ thống RESTful API hiệu năng cao, chú trọng Clean Architecture, tối ưu hóa quy trình ERP và tích hợp sâu rộng các nền tảng như SAP, M365.",
      cv: "Tải CV Cá Nhân",
      contact: "Liên hệ ngay",
      viewWork: "Xem dự án"
    },
    features: {
      title: "HỆ THỐNG THIẾT KẾ",
      slogan: "Sáng Tạo. Lập Trình. Phát Triển.",
      item1: "Clean Architecture & SOLID",
      item1Sub: "Mã nguồn tối ưu, dễ bảo trì",
      item2: "Fullstack Ecosystem",
      item2Sub: ".NET Core, Next.js, Flutter",
      item3: "Enterprise Integration",
      item3Sub: "SAP S/4HANA & Microsoft 365",
      item4: "Data-Driven Analytics",
      item4Sub: "Tối ưu hóa quy trình ERP nội bộ"
    },
    metrics: {
      exp: "Năm kinh nghiệm",
      projects: "Dự án hoàn thành",
      satisfaction: "Mức độ hoàn thành",
      clients: "Đối tác & Doanh nghiệp"
    },
    contactForm: {
      title: "Gửi tin nhắn liên hệ",
      name: "Họ và tên",
      email: "Địa chỉ email",
      message: "Nội dung tin nhắn",
      send: "Gửi tin nhắn",
      success: "Tin nhắn đã được gửi thành công!"
    },
    featured: {
      title: "Dự án Nổi bật",
      viewAll: "Xem tất cả dự án",
      viewCase: "Xem Case Study"
    },
    skills: {
      title: "Năng lực Chuyên môn"
    },
    footer: {
      rights: "Bản quyền thuộc về Phạm Nguyễn Hoàng Long.",
      slogan: "Xây dựng các giải pháp kỹ thuật số bền vững và hiệu năng cao."
    }
  },
  en: {
    hero: {
      greeting: "Hello, I'm",
      role: "Software Engineer & ERP Integration Specialist",
      available: "Available for freelance projects",
      about: "Result-oriented Software Engineer with hands-on experience in developing enterprise-grade applications. Specialized in Fullstack Development with the .NET ecosystem, optimizing ERP workflows, and integrating SAP and Microsoft 365.",
      cv: "Download CV / Resume",
      contact: "Get in touch",
      viewWork: "View my work"
    },
    features: {
      title: "DESIGN SYSTEM",
      slogan: "Craft. Code. Create.",
      item1: "Clean Architecture & SOLID",
      item1Sub: "Ensuring maintainable & scalable codebase",
      item2: "Fullstack Ecosystem",
      item2Sub: ".NET Core, Next.js, Flutter",
      item3: "Enterprise Integration",
      item3Sub: "SAP S/4HANA & Microsoft 365",
      item4: "Data-Driven Analytics",
      item4Sub: "Optimizing business workflow efficiency"
    },
    metrics: {
      exp: "Years Experience",
      projects: "Projects Completed",
      satisfaction: "Completion Rate",
      clients: "Corporate Partners"
    },
    contactForm: {
      title: "Let's connect",
      name: "Your Name",
      email: "Your Email",
      message: "Your Message",
      send: "Send Message",
      success: "Message sent successfully!"
    },
    featured: {
      title: "Featured Projects",
      viewAll: "View All Projects",
      viewCase: "View Case Study"
    },
    skills: {
      title: "Technical Expertise"
    },
    footer: {
      rights: "All rights reserved. Pham Nguyen Hoang Long.",
      slogan: "Building robust, scalable, and high-performance digital solutions."
    }
  }
};

export default function Home() {
  const { language, setLanguage, getProfileValue } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const t = translations[language] || translations.vi;

  const topProjects = projectsData.slice(0, 3);

  const skills = [
    { name: ".NET Core / C# / EF Core", value: 95 },
    { name: "Next.js / React / TypeScript", value: 90 },
    { name: "SQL Server / PostgreSQL", value: 90 },
    { name: "Flutter / Mobile Apps", value: 85 },
    { name: "Docker / Azure / DevOps", value: 80 }
  ];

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
          
          {/* Brand Card */}
          <SpotlightCard className="p-6 flex flex-col justify-between h-[200px]">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="h-3 w-3 rounded-full bg-purple-500 animate-pulse" />
                <span className="text-xs font-mono tracking-widest text-neutral-400">PORTFOLIO</span>
              </div>
              <h1 className="text-2xl font-bold text-white tracking-tight leading-none mb-2">
                LONG PHAM
              </h1>
              <p className="text-sm font-mono text-purple-400 font-semibold">{t.features.slogan}</p>
            </div>
            
            <div className="flex gap-2">
              <a 
                href={profile.contacts.github} 
                target="_blank" 
                rel="noreferrer" 
                className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.05] hover:bg-purple-500/10 hover:border-purple-500/40 hover:text-white transition-all duration-300"
              >
                <Github size={18} />
              </a>
              <a 
                href={profile.contacts.linkedin} 
                target="_blank" 
                rel="noreferrer" 
                className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.05] hover:bg-purple-500/10 hover:border-purple-500/40 hover:text-white transition-all duration-300"
              >
                <Linkedin size={18} />
              </a>
              <a 
                href={`mailto:${profile.contacts.email}`} 
                className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.05] hover:bg-purple-500/10 hover:border-purple-500/40 hover:text-white transition-all duration-300"
              >
                <Mail size={18} />
              </a>
            </div>
          </SpotlightCard>

          {/* Design System & Features Card */}
          <SpotlightCard className="p-6 flex-1 flex flex-col justify-between gap-6">
            <div>
              <h2 className="text-xs font-mono tracking-wider text-purple-400 mb-6 uppercase">
                {t.features.title}
              </h2>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400">
                    <Layers size={16} />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">{t.features.item1}</h3>
                    <p className="text-xs text-neutral-400 mt-0.5">{t.features.item1Sub}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400">
                    <Cpu size={16} />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">{t.features.item2}</h3>
                    <p className="text-xs text-neutral-400 mt-0.5">{t.features.item2Sub}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400">
                    <Laptop size={16} />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">{t.features.item3}</h3>
                    <p className="text-xs text-neutral-400 mt-0.5">{t.features.item3Sub}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400">
                    <Briefcase size={16} />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">{t.features.item4}</h3>
                    <p className="text-xs text-neutral-400 mt-0.5">{t.features.item4Sub}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-white/[0.04] text-xs text-neutral-500 font-mono">
              ⚡ Ambient Glowing System
            </div>
          </SpotlightCard>

        </div>

        {/* ========================================================
            COLUMN 2: MIDDLE MAIN CONTENT (Span 5/12)
           ======================================================== */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          {/* Integrated Miniature Navbar */}
          <SpotlightCard className="p-3 flex items-center justify-between">
            <div className="flex items-center gap-1">
              <a href="/" className="px-3 py-1.5 rounded-lg text-xs font-medium bg-purple-500/10 text-purple-300 border border-purple-500/20">
                {language === "vi" ? "Giới thiệu" : "Home"}
              </a>
              <a href="/projects" className="px-3 py-1.5 rounded-lg text-xs font-medium text-neutral-400 hover:text-white hover:bg-white/[0.03] transition-colors">
                {language === "vi" ? "Dự án" : "Projects"}
              </a>
              <a href="/selected-projects" className="px-3 py-1.5 rounded-lg text-xs font-medium text-neutral-400 hover:text-white hover:bg-white/[0.03] transition-colors">
                {language === "vi" ? "Dự án tiêu biểu" : "Selected Projects"}
              </a>
            </div>

            {/* Language Switcher */}
            <div className="flex items-center gap-1 bg-white/[0.03] rounded-lg p-1 border border-white/[0.05]">
              <button
                onClick={() => setLanguage("vi")}
                className={`px-2 py-1 rounded text-[10px] font-semibold transition-all ${
                  language === "vi" ? "bg-purple-600 text-white shadow-sm" : "text-neutral-400 hover:text-white"
                }`}
              >
                VI
              </button>
              <button
                onClick={() => setLanguage("en")}
                className={`px-2 py-1 rounded text-[10px] font-semibold transition-all ${
                  language === "en" ? "bg-purple-600 text-white shadow-sm" : "text-neutral-400 hover:text-white"
                }`}
              >
                EN
              </button>
            </div>
          </SpotlightCard>

          {/* Hero Bio Card */}
          <SpotlightCard className="p-6 relative">
            <div className="flex flex-col gap-6">
              {/* Top Row: Info on the left, Avatar on the right */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="space-y-3 flex-1">
                  {/* Available Badge */}
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-medium">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping" />
                    {t.hero.available}
                  </div>

                  <div>
                    <p className="text-sm font-mono text-neutral-400">{t.hero.greeting}</p>
                    <h2 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight mt-1">
                      {language === "vi" ? profile.name.vi : profile.name.en}
                    </h2>
                    <p className="text-sm font-medium text-purple-400 mt-1">{t.hero.role}</p>
                  </div>
                </div>

                {/* Avatar Box */}
                <div className="relative flex-shrink-0 mx-auto md:mx-0">
                  <div className="h-24 w-24 md:h-28 md:w-28 rounded-2xl overflow-hidden border-2 border-purple-500/30 shadow-2xl relative group-hover:border-purple-500 transition-colors duration-300">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img 
                      src={profile.avatar.url} 
                      alt={language === "vi" ? profile.avatar.alt.vi : profile.avatar.alt.en}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  {/* Glowing ring */}
                  <div className="absolute -inset-1.5 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-3xl opacity-20 blur-lg group-hover:opacity-40 transition-opacity duration-300 -z-10" />
                </div>
              </div>

              {/* Bottom Row: Full width Bio text */}
              <div className="space-y-4">
                <p className="text-xs md:text-sm text-neutral-300 leading-relaxed whitespace-pre-line">
                  {getProfileValue(profile.summary)}
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a 
                    href="#contact-form"
                    className="px-4 py-2 rounded-xl bg-purple-600 text-white text-xs font-semibold hover:bg-purple-500 transition-all duration-300 shadow-lg shadow-purple-600/20 inline-flex items-center gap-1.5"
                  >
                    {t.hero.contact} <ChevronRight size={14} />
                  </a>
                  <a 
                    href="/files/CV_PhamNguyenHoangLong.pdf" 
                    target="_blank"
                    className="px-4 py-2 rounded-xl bg-white/[0.03] border border-white/[0.06] text-neutral-300 text-xs font-semibold hover:bg-white/[0.06] hover:text-white transition-all duration-300 inline-flex items-center gap-1.5"
                  >
                    <Download size={14} /> {t.hero.cv}
                  </a>
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* Featured Projects Card Grid */}
          <SpotlightCard className="p-6 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-sm font-mono tracking-wider text-purple-400 uppercase font-semibold">
                  {t.featured.title}
                </h2>
                <a 
                  href="/projects" 
                  className="text-xs text-neutral-400 hover:text-purple-400 transition-colors inline-flex items-center gap-0.5"
                >
                  {t.featured.viewAll} <ArrowUpRight size={14} />
                </a>
              </div>

              <div className="space-y-4">
                {topProjects.map((p, idx) => (
                  <div 
                    key={idx}
                    className="group/item p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] hover:border-purple-500/30 transition-all duration-300 flex items-start gap-4"
                  >
                    {/* Project Thumbnail Image */}
                    {p.image && (
                      <div className="h-16 w-16 md:h-20 md:w-20 rounded-lg overflow-hidden flex-shrink-0 bg-neutral-900 border border-white/[0.04] relative">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img 
                          src={p.image} 
                          alt={language === "vi" ? p.title.vi : p.title.en} 
                          className="h-full w-full object-cover transition-transform duration-300 group-hover/item:scale-105" 
                        />
                      </div>
                    )}
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-sm font-semibold text-white truncate group-hover/item:text-purple-300 transition-colors">
                          {language === "vi" ? p.title.vi : p.title.en}
                        </h3>
                        <span className="text-[10px] font-mono text-neutral-500 flex-shrink-0">{p.year}</span>
                      </div>
                      
                      <p className="text-[11px] md:text-xs text-neutral-400 mt-1 line-clamp-2 leading-relaxed">
                        {language === "vi" ? p.description.vi : p.description.en}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {p.tech.slice(0, 3).map((tag, tIdx) => (
                          <span key={tIdx} className="text-[9px] px-2 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 font-mono">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="pt-6 mt-6 border-t border-white/[0.04] flex justify-center">
              <a 
                href="/projects"
                className="w-full py-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20 hover:bg-purple-500/20 text-purple-300 text-xs font-semibold text-center transition-colors inline-flex items-center justify-center gap-1.5"
              >
                {t.featured.viewAll} <ChevronRight size={14} />
              </a>
            </div>
          </SpotlightCard>

        </div>

        {/* ========================================================
            COLUMN 3: RIGHT SIDEBAR (Span 4/12)
           ======================================================== */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Skills / Technical Expertise */}
          <SpotlightCard className="p-6">
            <h2 className="text-xs font-mono tracking-wider text-purple-400 mb-6 uppercase font-semibold">
              {t.skills.title}
            </h2>

            <div className="space-y-4">
              {skills.map((skill, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-medium">
                    <span className="text-neutral-200">{skill.name}</span>
                    <span className="text-purple-400 font-mono">{skill.value}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-white/[0.04] rounded-full overflow-hidden border border-white/[0.02] relative">
                    <motion.div 
                      className="h-full bg-gradient-to-r from-purple-600 to-indigo-500 rounded-full relative"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.value}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: "easeOut" }}
                    >
                      {/* Interactive glow pointer */}
                      <div className="absolute right-0 top-0 bottom-0 w-2 bg-white blur-[2px]" />
                    </motion.div>
                  </div>
                </div>
              ))}
            </div>
          </SpotlightCard>

          {/* Metrics Card Row */}
          <div className="grid grid-cols-2 gap-4">
            <SpotlightCard className="p-4 flex flex-col items-center justify-center text-center">
              <span className="text-3xl font-extrabold text-white font-mono tracking-tight bg-gradient-to-r from-purple-400 to-indigo-300 bg-clip-text text-transparent">
                2+
              </span>
              <span className="text-[10px] text-neutral-400 mt-1 uppercase tracking-wider font-semibold font-mono">
                {t.metrics.exp}
              </span>
            </SpotlightCard>

            <SpotlightCard className="p-4 flex flex-col items-center justify-center text-center">
              <span className="text-3xl font-extrabold text-white font-mono tracking-tight bg-gradient-to-r from-purple-400 to-indigo-300 bg-clip-text text-transparent">
                10+
              </span>
              <span className="text-[10px] text-neutral-400 mt-1 uppercase tracking-wider font-semibold font-mono">
                {t.metrics.projects}
              </span>
            </SpotlightCard>
          </div>

          {/* Contact / Let's Connect Card */}
          <div id="contact-form">
            <SpotlightCard className="p-6">
              <h2 className="text-xs font-mono tracking-wider text-purple-400 mb-4 uppercase font-semibold">
                {t.contactForm.title}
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
                    <span className="text-sm font-semibold">{t.contactForm.success}</span>
                  </motion.div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div>
                      <input 
                        type="text" 
                        placeholder={t.contactForm.name} 
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        required
                        className="w-full bg-white/[0.02] border border-white/[0.06] focus:border-purple-500 focus:bg-white/[0.04] outline-none rounded-xl px-4 py-2.5 text-xs text-white transition-all placeholder-neutral-500"
                      />
                    </div>
                    <div>
                      <input 
                        type="email" 
                        placeholder={t.contactForm.email} 
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        required
                        className="w-full bg-white/[0.02] border border-white/[0.06] focus:border-purple-500 focus:bg-white/[0.04] outline-none rounded-xl px-4 py-2.5 text-xs text-white transition-all placeholder-neutral-500"
                      />
                    </div>
                    <div>
                      <textarea 
                        placeholder={t.contactForm.message} 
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
                      <Send size={12} /> {t.contactForm.send}
                    </button>
                  </form>
                )}
              </AnimatePresence>
            </SpotlightCard>
          </div>

          {/* Integrated Bento Footer Card */}
          <SpotlightCard className="p-6 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <span className="text-[10px] font-mono tracking-widest text-neutral-500 uppercase">Pham Nguyen Hoang Long</span>
              <p className="text-xs text-neutral-400 leading-relaxed">
                {t.footer.slogan}
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-white/[0.04] text-[10px] text-neutral-500 font-mono">
              <span>© {new Date().getFullYear()} {t.footer.rights}</span>
              <div className="flex gap-3">
                <a href="/projects" className="hover:text-purple-400 transition-colors">Projects</a>
                <a href="#about" className="hover:text-purple-400 transition-colors">Top</a>
              </div>
            </div>
          </SpotlightCard>

        </div>

      </div>

    </div>
  );
}