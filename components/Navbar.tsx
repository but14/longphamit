"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

import SpotlightCard from "@/components/SpotlightCard";

export default function Navbar() {
  const pathname = usePathname();
  const { language, setLanguage } = useLanguage();
  const [mounted, setMounted] = useState(false);

  // Định nghĩa các liên kết cho cả hai ngôn ngữ
  const links = {
    vi: [
      { href: "/", label: "Giới thiệu" },
      { href: "/projects", label: "Dự án" },
      { href: "/selected-projects", label: "Dự án tiêu biểu" },
      { href: "/blog", label: "Blog" },
    ],
    en: [
      { href: "/", label: "About" },
      { href: "/projects", label: "Projects" },
      { href: "/selected-projects", label: "Selected Projects" },
      { href: "/blog", label: "Blog" },
    ],
  };

  // Đảm bảo hydration
  useEffect(() => {
    setMounted(true);
  }, []);

  if (pathname === "/") return null;

  // Chỉ render khi đã mounted để tránh lỗi hydration
  if (!mounted) {
    return (
      <div className="sticky top-4 z-50 w-full max-w-[1750px] mx-auto px-4 pointer-events-none">
        <div className="p-3 flex items-center justify-between w-full pointer-events-auto bg-[#050506]/80 backdrop-blur-md rounded-2xl border border-white/[0.06] h-12" />
      </div>
    );
  }

  return (
    <motion.div
      className="sticky top-4 z-50 w-full max-w-[1750px] mx-auto px-4 pointer-events-none"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <SpotlightCard className="p-3 flex items-center justify-between w-full pointer-events-auto bg-[#050506]/85 backdrop-blur-md">
        <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
          {links[language].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-300 border whitespace-nowrap ${
                pathname === link.href
                  ? "bg-purple-500/10 text-purple-300 border-purple-500/20 shadow-[0_0_15px_rgba(94,106,210,0.1)]"
                  : "bg-transparent text-neutral-400 border-transparent hover:text-white hover:bg-white/[0.03]"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Language Switcher */}
        <div className="flex items-center gap-1 bg-white/[0.03] rounded-lg p-1 border border-white/[0.05] flex-shrink-0">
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
    </motion.div>
  );
}
