"use client";
import React, { useState, useEffect } from "react";
import { 
  Shield, 
  Award, 
  BookOpen, 
  Users, 
  ChevronLeft,
  Building,
  Target,
  Sparkles,
  Database,
  AlertTriangle
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { usePortfolio } from "@/contexts/PortfolioContext";
import SpotlightCard from "@/components/SpotlightCard";

const translations = {
  vi: {
    back: "Quay lại trang chủ",
    badgeMember: "Thành viên Hiệp hội NCA",
    ncaProfile: "Hồ sơ Chuyên gia NCA",
    organization: "Đơn vị công tác",
    rolesTitle: "Vai trò trong Tổ chức",
    primaryRole: "Vai trò chính",
    secondaryRole1: "Vai trò phụ 1",
    secondaryRole2: "Vai trò phụ 2",
    teachingRole: "Hoạt động giảng dạy",
    academicDomain: "Học vấn & Lĩnh vực",
    specialization: "Chuyên sâu",
    certsTitle: "Chứng chỉ & Trình độ Chuyên môn",
    roleNames: {
      management: "Quản lý",
      technical: "Kỹ thuật",
      teaching: "Giảng dạy",
      digitalTransformation: "Chuyên gia Chuyển đổi số"
    },
    levels: {
      elementary: "Sơ cấp",
      intermediate: "Trung cấp",
      advanced: "Cao cấp"
    }
  },
  en: {
    back: "Back to Home",
    badgeMember: "NCA Association Member",
    ncaProfile: "NCA Expert Profile",
    organization: "Organization",
    rolesTitle: "Organizational Roles",
    primaryRole: "Primary Role",
    secondaryRole1: "Secondary Role 1",
    secondaryRole2: "Secondary Role 2",
    teachingRole: "Teaching & Training",
    academicDomain: "Education & Domain",
    specialization: "Specialization",
    certsTitle: "Certifications & Expert Level",
    roleNames: {
      management: "Management",
      technical: "Technical",
      teaching: "Teaching / Instruction",
      digitalTransformation: "Digital Transformation Specialist"
    },
    levels: {
      elementary: "Elementary",
      intermediate: "Intermediate",
      advanced: "Advanced"
    }
  }
};

export default function NCAProfilePage() {
  const { language } = useLanguage();
  const { name } = usePortfolio();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const t = translations[language] || translations.vi;

  return (
    <div className="relative min-h-screen text-neutral-200 py-6 w-full max-w-full z-10">
      
      {/* Ambient background light */}
      <div className="absolute top-[10%] right-[10%] w-[35vw] h-[35vw] bg-emerald-500/5 rounded-full blur-[130px] pointer-events-none z-0" />
      <div className="absolute bottom-[10%] left-[10%] w-[30vw] h-[30vw] bg-purple-500/5 rounded-full blur-[120px] pointer-events-none z-0" />

      {/* Breadcrumb Navigation */}
      <div className="mb-6 relative z-10">
        <a 
          href="/" 
          className="inline-flex items-center gap-2 text-xs font-mono text-neutral-400 hover:text-purple-400 transition-colors py-1.5 px-3 rounded-lg bg-white/[0.02] border border-white/[0.04]"
        >
          <ChevronLeft size={14} />
          {t.back}
        </a>
      </div>

      {/* Grid container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10">
        
        {/* ==========================================
            LEFT SIDE: HERO & ROLES (Col Span 5)
           ========================================== */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          {/* Main profile identity card */}
          <SpotlightCard className="p-6 relative overflow-hidden">
            {/* Glowing pattern */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/10 rounded-full blur-2xl" />
            
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-2xl">
                  <Shield size={24} className="animate-pulse" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase tracking-widest bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                    {t.badgeMember}
                  </span>
                  <h1 className="text-2xl font-bold text-white mt-1">{name[language]}</h1>
                </div>
              </div>

              {/* Status badges */}
              <div className="flex flex-wrap gap-2">
                <span className="text-xs px-2.5 py-1 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-300 font-medium">
                  {language === "vi" ? "Chuyên gia Tích cực" : "Active Specialist"}
                </span>
                <span className="text-xs px-2.5 py-1 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-300 font-medium">
                  {language === "vi" ? "Theo chiến dịch" : "Campaign-based"}
                </span>
                <span className="text-xs px-2.5 py-1 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-300 font-medium">
                  {language === "vi" ? "Sẵn sàng ứng cứu sự cố" : "Emergency Incident Responder"}
                </span>
              </div>

              <div className="space-y-3 pt-4 border-t border-white/[0.04]">
                <div className="flex items-center gap-2.5 text-xs text-neutral-400">
                  <Building size={14} className="text-purple-400" />
                  <span>{t.organization}: <strong>Tập đoàn I Group</strong></span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-neutral-400">
                  <Users size={14} className="text-purple-400" />
                  <span>{language === "vi" ? "Vai trò NCA: Thành viên" : "NCA Role: Professional Member"}</span>
                </div>
                
              </div>
            </div>
          </SpotlightCard>

          {/* Roles inside organization */}
          <SpotlightCard className="p-6 flex flex-col gap-5">
            <h2 className="text-xs font-mono tracking-wider text-purple-400 uppercase font-bold">
              {t.rolesTitle}
            </h2>

            <div className="space-y-4">
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.04] flex items-start gap-3">
                <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/20">
                  <Users size={16} />
                </div>
                <div>
                  <h3 className="text-xs text-neutral-400 font-mono">{t.primaryRole}</h3>
                  <p className="text-sm font-semibold text-white mt-0.5">{t.roleNames.management}</p>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.04] flex items-start gap-3">
                <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
                  <BookOpen size={16} />
                </div>
                <div className="flex-1">
                  <h3 className="text-xs text-neutral-400 font-mono">{t.secondaryRole1}</h3>
                  <p className="text-sm font-semibold text-white mt-0.5">{t.academicDomain}</p>
                  <p className="text-xs text-neutral-400 mt-1">
                    {language === "vi" ? "Đại học | CNTT & Viễn thông" : "University | IT & Telecommunications"}
                  </p>
                  <div className="mt-2 text-xs py-1 px-2.5 rounded bg-purple-500/10 border border-purple-500/20 text-purple-300 inline-block font-mono">
                    {t.specialization}: {t.roleNames.digitalTransformation}
                  </div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.04] flex items-start gap-3">
                <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <Shield size={16} />
                </div>
                <div>
                  <h3 className="text-xs text-neutral-400 font-mono">{t.secondaryRole2}</h3>
                  <p className="text-sm font-semibold text-white mt-0.5">{t.roleNames.technical}</p>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.04] flex items-start gap-3">
                <div className="p-2 rounded-lg bg-rose-500/10 text-rose-400 border border-rose-500/20">
                  <Award size={16} />
                </div>
                <div>
                  <h3 className="text-xs text-neutral-400 font-mono">{t.teachingRole}</h3>
                  <p className="text-sm font-semibold text-white mt-0.5">{language === "vi" ? "Giảng dạy công nghệ" : "Technology Teaching"}</p>
                </div>
              </div>
            </div>
          </SpotlightCard>

        </div>

        {/* ==========================================
            RIGHT SIDE: SPECIFIC JOBS & CERTS (Col Span 7)
           ========================================== */}
        <div className="lg:col-span-7 flex flex-col gap-6">

          {/* Specific Involved Activities & Tasks */}
          <SpotlightCard className="p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
            <h2 className="text-xs font-mono tracking-wider text-purple-400 uppercase font-bold mb-5 flex items-center gap-2">
              <Sparkles size={16} className="text-purple-400" />
              {language === "vi" ? "Các công việc cụ thể đang tham gia" : "Specific Engagements & Responsibilities"}
            </h2>

            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] transition-all">
                <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                  <Database size={16} className="text-purple-400" />
                  {language === "vi" ? "1. Quản lý & Phát triển Phần mềm Chuyển đổi số" : "1. Digital Transformation & Software Management"}
                </h3>
                <p className="text-xs text-neutral-400 mt-2 leading-relaxed">
                  {language === "vi"
                    ? "Thực hiện thiết kế, quản lý vòng đời phát triển các hệ thống phần mềm nghiệp vụ (HRM, DMS, ERP Core) trong doanh nghiệp. Đảm bảo quy trình tích hợp hệ thống hoạt động ổn định và tối ưu."
                    : "Presiding and executing the design and lifecycle management of business software systems (HRM, DMS, ERP Core). Ensuring system integration processes run stably and optimally."}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] transition-all">
                <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                  <AlertTriangle size={16} className="text-rose-400" />
                  {language === "vi" ? "2. Tư vấn & Ứng cứu Sự cố An ninh mạng Khẩn cấp" : "2. Cyber Security Consulting & Incident Response"}
                </h3>
                <p className="text-xs text-neutral-400 mt-2 leading-relaxed">
                  {language === "vi"
                    ? "Tham gia hỗ trợ kỹ thuật thực chiến, sẵn sàng tư vấn, định vị lỗi và cô lập các sự cố an ninh mạng đột xuất cho doanh nghiệp đối tác. Thực hiện xây dựng Báo cáo phân tích sự cố chuyên sâu."
                    : "Participating in practical technical support, ready to consult, locate faults, and isolate sudden cybersecurity incidents. Constructing deep Incident Analysis Reports."}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] transition-all">
                <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                  <BookOpen size={16} className="text-emerald-400" />
                  {language === "vi" ? "3. Giảng dạy, Đào tạo & Xây dựng Tài liệu Tri thức" : "3. Teaching, Training & Knowledge Documentation"}
                </h3>
                <p className="text-xs text-neutral-400 mt-2 leading-relaxed">
                  {language === "vi"
                    ? "Thực hiện vai trò đào tạo lập trình, chia sẻ tri thức công nghệ nâng cao nhận thức bảo mật. Biên soạn tài liệu tri thức tiêu chuẩn (Knowledge Base) và cẩm nang ứng phó sự cố cho cộng đồng."
                    : "Executing roles in programming instruction, sharing technology knowledge to raise security awareness. Authoring standard knowledge base documentation and incident response playbooks."}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] transition-all">
                <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                  <Sparkles size={16} className="text-blue-400" />
                  {language === "vi" ? "4. Trực quan hoá Dữ liệu & Thiết kế Kỹ thuật số" : "4. Data Visualization & Digital Design"}
                </h3>
                <p className="text-xs text-neutral-400 mt-2 leading-relaxed">
                  {language === "vi"
                    ? "Hỗ trợ thiết kế, trực quan hoá các luồng nghiệp vụ dữ liệu phức tạp. Phát triển các ứng dụng Web/App nội bộ chất lượng cao nhằm hỗ trợ truyền thông đa phương tiện của Hiệp hội."
                    : "Supporting design and visualization of complex operational data flows. Developing premium internal Web/App tools to support the Association's multimedia communication."}
                </p>
              </div>
            </div>
          </SpotlightCard>

          {/* Certificates Levels Card */}
          <SpotlightCard className="p-6">
            <h2 className="text-xs font-mono tracking-wider text-purple-400 uppercase font-bold mb-5">
              {t.certsTitle}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-white/[0.01] border border-white/[0.04] hover:border-purple-500/25 transition-all">
                <div className="flex justify-between items-start">
                  <span className="text-xs font-mono text-purple-400 uppercase">{language === "vi" ? "Hạ tầng & Đám mây" : "Infrastructure & Cloud"}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 font-mono border border-purple-500/30">
                    {t.levels.intermediate}
                  </span>
                </div>
                <p className="text-xs text-neutral-400 mt-2 font-mono">AWS Associate, Azure Fundamentals (AZ-900)</p>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.01] border border-white/[0.04] hover:border-purple-500/25 transition-all">
                <div className="flex justify-between items-start">
                  <span className="text-xs font-mono text-purple-400 uppercase">{language === "vi" ? "Kỹ thuật thực chiến" : "Practical Tech"}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 font-mono border border-blue-500/30">
                    {t.levels.elementary}
                  </span>
                </div>
                <p className="text-xs text-neutral-400 mt-2 font-mono">CEH (Certified Ethical Hacker)</p>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.01] border border-white/[0.04] hover:border-purple-500/25 transition-all">
                <div className="flex justify-between items-start">
                  <span className="text-xs font-mono text-purple-400 uppercase">{language === "vi" ? "Quản trị & Kiểm toán" : "Governance & Audit"}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono border border-emerald-500/30">
                    {t.levels.elementary}
                  </span>
                </div>
                <p className="text-xs text-neutral-400 mt-2 font-mono">ITIL v4 Service Management practices</p>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.01] border border-white/[0.04] hover:border-purple-500/25 transition-all">
                <div className="flex justify-between items-start">
                  <span className="text-xs font-mono text-purple-400 uppercase">{language === "vi" ? "Sản phẩm hãng" : "Vendor Products"}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-mono border border-indigo-500/30">
                    {t.levels.elementary}
                  </span>
                </div>
                <p className="text-xs text-neutral-400 mt-2 font-mono">SAP S/4HANA & Microsoft 365 Enterprise integrations</p>
              </div>
            </div>
          </SpotlightCard>

        </div>

      </div>

    </div>
  );
}
