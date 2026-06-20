"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FileText, 
  GitBranch, 
  Database, 
  Network, 
  ChevronLeft,
  Info,
  Maximize2,
  X
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import SpotlightCard from "@/components/SpotlightCard";
import Link from "next/link";

export default function SelectedProjects() {
  const { language } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  // Nội dung dự án IOffice - Phân hệ HR - Tính năng Quản lý hồ sơ nhân viên
  const projectContent = {
    vi: {
      title: "Dự Án IOffice - Phân Hệ HR",
      feature: "Tính năng Quản lý hồ sơ nhân viên",
      role: "Business Analyst chính (Lead BA)",
      duration: "2025 - 2026",
      team: "6 thành viên",
      tech: ".NET Core, Next.js, PostgreSQL, EF Core, Docker, RESTful API",
      overview: "Dự án tập trung vào số hóa và quản lý tập trung toàn bộ hồ sơ nhân viên của doanh nghiệp. Giải pháp giúp chuẩn hóa cấu trúc dữ liệu, giải quyết triệt để vấn đề trùng lặp thông tin và lưu vết lịch sử làm việc qua nhiều thời kỳ.",
      contextTitle: "1. Bối cảnh & Vấn đề",
      contextDesc: "Trước khi triển khai, thông tin nhân sự phân tán ở nhiều file Excel và phần mềm rời rạc, dẫn đến dữ liệu không đồng nhất, trùng lặp và không lưu giữ được lịch sử làm việc của nhân viên cũ khi họ quay trở lại công ty.",
      solutionTitle: "2. Giải pháp nghiệp vụ",
      solutionDesc: "Thiết kế lõi dữ liệu quản lý thông tin tập trung, tự động hóa quy trình nhập liệu/import file, kiểm tra trùng lặp thông minh qua số CCCD/Hộ chiếu, và phân quyền dữ liệu chặt chẽ cho từng đối tượng (HR, Nhân viên, BOD, IT).",
      resultsTitle: "3. Kết quả đạt được",
      resultsBullets: [
        "100% hồ sơ nhân viên được lưu trữ tập trung và loại bỏ hoàn toàn trùng lặp thông tin.",
        "Rút ngắn 60% thời gian tạo mới hồ sơ nhờ cơ chế tự động điền và kế thừa thông tin cũ.",
        "Lưu vết chi tiết lịch sử thay đổi (Audit Log) phục vụ hậu kiểm và quản trị tri thức.",
        "Quy trình tự phục vụ (Self-service) cho phép nhân viên tự cập nhật thông tin cá nhân dễ dàng."
      ],
      bullets: {
        srs: [
          "Bối cảnh: Dữ liệu phân tán ở nhiều file, trùng lặp thông tin, khó kiểm soát lịch sử.",
          "Stakeholders chính: HR (Đối soát, nhập liệu), Nhân viên (Xem, tự cập nhật), BOD (Dashboard, báo cáo), IT (Vận hành, phân quyền).",
          "Giải pháp: Mô hình hồ sơ dùng chung, sinh mã nhân viên tự động, kế thừa lịch sử khi nhân viên cũ quay lại.",
          "Yêu cầu cốt lõi: Không trùng lặp CCCD/Hộ chiếu, logic kiểm tra và validation dữ liệu chặt chẽ."
        ],
        swimlane: [
          "Quy trình gồm 3 làn chính: Bộ phận Nhân sự (HR), Hệ thống tự động, và Nhân viên.",
          "HR: Tạo/Import danh sách nhân sự mới và nhập thông tin bổ sung.",
          "Hệ thống: Kiểm tra tính hợp lệ và tự động cập nhật trạng thái hồ sơ sang 'Đã kích hoạt' nếu hợp lệ.",
          "Nhân viên: Chủ động truy cập xem hồ sơ cá nhân và tự chỉnh sửa thông tin khi có thay đổi."
        ],
        dfd: [
          "Tác nhân: HR (Nhập/Đối soát), Nhân viên (Tự cập nhật), BOD (Xem báo cáo/Dashboard).",
          "Bộ nhớ chính: Kho lưu trữ 'Hồ sơ nhân sự' tập trung.",
          "5 Quy trình nghiệp vụ cốt lõi: (1) Tạo hồ sơ, (2) Kiểm tra thông tin, (3) Import file hàng loạt, (4) Cập nhật thông tin, (5) Xem/Xuất báo cáo."
        ],
        erd: [
          "Bảng trung tâm: PERSON lưu giữ thông tin định danh gốc (Họ tên, Ngày sinh, CCCD, MST).",
          "Quan hệ 1-N: Person liên kết với các bảng nghiệp vụ Address, Identity Document, Bank Account, Work Experience.",
          "Phân tách nghiệp vụ: Tách PERSON dùng chung với EMPLOYEE_RECORD theo từng pháp nhân và lần làm việc.",
          "Theo dõi lịch sử: Lưu trữ lịch sử điều chuyển, phân quyền và lịch sử hoạt động qua EMPLOYMENT_HISTORY và AUDIT_LOG."
        ]
      }
    },
    en: {
      title: "IOffice Project - HR Module",
      feature: "Employee Profile Management Feature",
      role: "Lead Business Analyst (Lead BA)",
      duration: "2025 - 2026",
      team: "6 Members",
      tech: ".NET Core, Next.js, PostgreSQL, EF Core, Docker, RESTful API",
      overview: "Focused on digitizing and centralizing employee records. Resolves data fragmentation, duplicate profiles, and preserves historical data of re-hired personnel across multiple tenures.",
      contextTitle: "1. Context & Problems",
      contextDesc: "Prior to deployment, employee data was scattered across Excel files, leading to inconsistent records, identity duplicates, and loss of historical profiles for re-hired workers.",
      solutionTitle: "2. Business Solution",
      solutionDesc: "Designed a centralized data core with automated workflows for bulk importing, real-time validation checks via Citizen ID/Passport, and strict data security roles (HR, Employee, BOD, IT).",
      resultsTitle: "3. Key Achievements",
      resultsBullets: [
        "100% centralized records with zero identity duplication.",
        "60% reduction in onboarding time through historical data inheritance.",
        "Complete audit trail of profile changes (Audit Log) for compliance.",
        "Employee self-service workflow enabled for profile updates."
      ],
      bullets: {
        srs: [
          "Context: Fragmented data, duplicate profiles, and loss of employment history.",
          "Key Stakeholders: HR (onboarding & auditing), Employee (view/update), BOD (dashboards & reports), IT (operations & permissions).",
          "Solution: Unified profile core, auto-generated IDs, and tenure history preservation.",
          "Core Needs: Zero Citizen ID/Passport duplication, strict validation logic."
        ],
        swimlane: [
          "Workflow split into 3 lanes: HR, System Automation, and Employee.",
          "HR: Creates/Imports staff and fills supplementary profile fields.",
          "System: Evaluates inputs and auto-updates profile status to 'Activated' if valid.",
          "Employee: Signs in to view and self-update personal details."
        ],
        dfd: [
          "Actors: HR (operations & audit), Employee (profile updates), BOD (reports & dashboards).",
          "Primary Storage: Centralized 'Employee Profile' data store.",
          "5 Core Processes: (1) Create profile, (2) Validate fields, (3) Bulk Import, (4) Profile update, (5) View/Export reports."
        ],
        erd: [
          "Central Entity: PERSON storing primary identity details (Name, DOB, ID, Tax Code).",
          "1-N Mappings: Link Person to Address, Identity Document, Bank Account, Work Experience.",
          "Operational Splitting: Separates common PERSON from distinct corporate EMPLOYEE_RECORDs.",
          "Compliance Logs: Tracks history and security actions via EMPLOYMENT_HISTORY and AUDIT_LOG."
        ]
      }
    }
  };

  const current = projectContent[language];

  const diagrams = [
    {
      id: "srs",
      titleKey: language === "vi" ? "1. Tài liệu Đặc tả Yêu cầu (SRS)" : "1. Software Requirements Specification (SRS)",
      descKey: language === "vi" ? "Mô tả bối cảnh và yêu cầu cốt lõi của tính năng quản lý hồ sơ nhân viên trong phân hệ HR của dự án IOffice." : "Defines the business context, needs, and functional scope of the IOffice employee profile module.",
      icon: <FileText className="text-blue-400" size={24} />,
      src: "/images/projects/srs.png",
      bullets: current.bullets.srs
    },
    {
      id: "swimlane",
      titleKey: language === "vi" ? "2. Quy trình phân làn nghiệp vụ (Swimlane Diagram)" : "2. Workflow Swimlane Diagram",
      descKey: language === "vi" ? "Định nghĩa quy trình tương tác chuẩn hóa giữa HR, Hệ thống tự động và Nhân viên khi tạo và chỉnh sửa thông tin." : "Maps interactive workflows between HR, System Automation, and Employees.",
      icon: <GitBranch className="text-emerald-400" size={24} />,
      src: "/images/projects/swimlane.png",
      bullets: current.bullets.swimlane
    },
    {
      id: "dfd",
      titleKey: language === "vi" ? "3. Biểu đồ luồng dữ liệu (Data Flow Diagram - DFD)" : "3. Data Flow Diagram (DFD)",
      descKey: language === "vi" ? "Kiến trúc các luồng thông tin vào/ra hệ thống phục vụ 5 tiến trình cốt lõi trong nghiệp vụ quản lý hồ sơ." : "Identifies external actors, core data flows, and central storage processes.",
      icon: <Network className="text-purple-400" size={24} />,
      src: "/images/projects/dfd.png",
      bullets: current.bullets.dfd
    },
    {
      id: "erd",
      titleKey: language === "vi" ? "4. Thiết kế cơ sở dữ liệu (Entity Relationship Diagram - ERD)" : "4. Entity Relationship Diagram (ERD)",
      descKey: language === "vi" ? "Cơ cấu cơ sở dữ liệu quan hệ, tách biệt thông tin định danh Person và lịch sử công tác của Employee Record." : "Relational database schema separating core identity fields from corporate records.",
      icon: <Database className="text-amber-400" size={24} />,
      src: "/images/projects/erd.png",
      bullets: current.bullets.erd
    }
  ];

  return (
    <div className="relative min-h-screen text-neutral-200 py-2 w-full max-w-full z-10">
      {/* Background ambient light effects */}
      <div className="absolute top-[10%] left-[10%] w-[30vw] h-[30vw] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none animate-float z-0" />
      <div className="absolute bottom-[20%] right-[10%] w-[35vw] h-[35vw] bg-purple-500/5 rounded-full blur-[140px] pointer-events-none animate-float-delayed z-0" />

      {/* Grid container for Bento Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10">
        
        {/* ========================================================
            COLUMN 1: HEADER & SPECS (Span 4/12)
           ======================================================== */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <SpotlightCard className="p-6 flex flex-col justify-between min-h-[200px]">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Link 
                  href="/projects" 
                  className="flex items-center gap-1 text-xs text-neutral-400 hover:text-emerald-400 transition-colors"
                >
                  <ChevronLeft size={14} /> {language === "vi" ? "Quay lại Dự án" : "Back to Projects"}
                </Link>
              </div>
              <h1 className="text-2xl font-extrabold text-white tracking-tight leading-tight mb-2">
                {current.title}
              </h1>
              <p className="text-xs text-emerald-400 font-mono font-semibold uppercase tracking-wider">
                {current.feature}
              </p>
            </div>
            <div className="pt-4 border-t border-white/[0.04] text-[10px] text-neutral-500 font-mono">
              ★ CASE STUDY: HR PROFILE SYSTEM
            </div>
          </SpotlightCard>

          {/* Project Details Bento Box */}
          <SpotlightCard className="p-6 flex flex-col gap-6">
            <div className="space-y-4">
              <h2 className="text-xs font-mono tracking-wider text-emerald-400 uppercase font-semibold">
                {language === "vi" ? "THÔNG TIN TRIỂN KHAI" : "SPECS"}
              </h2>

              <div className="space-y-4 text-xs">
                <div>
                  <span className="text-neutral-500 font-mono block mb-1">PROJECT NAME</span>
                  <span className="text-sm font-semibold text-white">{current.title}</span>
                </div>
                <div>
                  <span className="text-neutral-500 font-mono block mb-1">MY ROLE</span>
                  <span className="text-sm font-semibold text-emerald-400">{current.role}</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-neutral-500 font-mono block mb-1">TIMELINE</span>
                    <span className="text-sm font-semibold text-white">{current.duration}</span>
                  </div>
                  <div>
                    <span className="text-neutral-500 font-mono block mb-1">TEAM SIZE</span>
                    <span className="text-sm font-semibold text-white">{current.team}</span>
                  </div>
                </div>
                <div>
                  <span className="text-neutral-500 font-mono block mb-1">TECH STACK</span>
                  <p className="text-xs text-neutral-300 font-semibold leading-relaxed">
                    {current.tech}
                  </p>
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* Project Context & Solution */}
          <SpotlightCard className="p-6 flex flex-col gap-4">
            <div>
              <h3 className="text-xs font-mono text-emerald-400 uppercase font-semibold mb-2">
                {current.contextTitle}
              </h3>
              <p className="text-xs text-neutral-300 leading-relaxed">
                {current.contextDesc}
              </p>
            </div>
            <div>
              <h3 className="text-xs font-mono text-emerald-400 uppercase font-semibold mb-2">
                {current.solutionTitle}
              </h3>
              <p className="text-xs text-neutral-300 leading-relaxed">
                {current.solutionDesc}
              </p>
            </div>
          </SpotlightCard>
        </div>

        {/* ========================================================
            COLUMN 2: DETAILED SECTIONS & ILLUSTRATIONS (Span 8/12)
           ======================================================== */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {/* Key Achievements */}
          <SpotlightCard className="p-6">
            <h2 className="text-sm font-mono tracking-wider text-emerald-400 uppercase font-semibold mb-4">
              {current.resultsTitle}
            </h2>
            <ul className="space-y-3 text-xs text-neutral-300">
              {current.resultsBullets.map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 mt-1.5 flex-shrink-0" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </SpotlightCard>

          {/* Diagrams Showcase */}
          <div className="space-y-6">
            {diagrams.map((diag) => (
              <SpotlightCard key={diag.id} className="p-6 transition-all duration-300">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  {/* Visual diagram wrapper */}
                  <div className="md:col-span-6 flex flex-col justify-center">
                    <div className="group relative rounded-xl overflow-hidden border border-white/[0.06] bg-neutral-950 aspect-[4/3] flex items-center justify-center cursor-zoom-in">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img 
                        src={diag.src} 
                        alt={diag.titleKey}
                        className="object-contain w-full h-full max-h-[300px] transition-transform duration-500 group-hover:scale-105"
                      />
                      {/* Ambient hover overlays */}
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <button 
                          onClick={() => setSelectedImage(diag.src)}
                          className="p-3 rounded-full bg-emerald-500 text-black hover:bg-emerald-400 transform scale-90 group-hover:scale-100 transition-all duration-300"
                        >
                          <Maximize2 size={20} />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Descriptive content */}
                  <div className="md:col-span-6 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2.5 mb-3">
                        {diag.icon}
                        <h3 className="text-base md:text-lg font-bold text-white tracking-tight">
                          {diag.titleKey}
                        </h3>
                      </div>

                      <p className="text-xs md:text-sm text-neutral-400 leading-relaxed mb-4">
                        {diag.descKey}
                      </p>

                      <ul className="space-y-2 text-xs text-neutral-300 pl-1">
                        {diag.bullets.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2">
                            <span className="text-emerald-400 font-bold select-none mt-0.5">•</span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 mt-4 border-t border-white/[0.04] flex justify-end">
                      <button 
                        onClick={() => setSelectedImage(diag.src)}
                        className="text-[11px] font-semibold text-emerald-400 hover:text-emerald-300 inline-flex items-center gap-1 transition-colors"
                      >
                        {language === "vi" ? "Phóng to hình ảnh" : "Zoom Image"} <Maximize2 size={12} />
                      </button>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>

      </div>

      {/* Lightbox / Image Zoom Overlay */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 bg-black/95 z-[999] flex items-center justify-center p-4 md:p-8 cursor-zoom-out"
          >
            <button 
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-all"
            >
              <X size={24} />
            </button>
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative max-w-5xl w-full h-[85vh] flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src={selectedImage} 
                alt="Diagram Zoom"
                className="max-w-full max-h-full object-contain rounded-xl shadow-2xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
