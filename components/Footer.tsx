"use client";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();
  const currentYear = new Date().getFullYear();

  if (pathname === "/") return null;

  return (
    <motion.footer
      className="border-t border-white/[0.04] py-8 mt-16 bg-[#020203]/50 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5, duration: 0.5 }}
    >
      <div className="w-full max-w-[1750px] mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <motion.div
            className="text-neutral-400 text-sm font-mono"
            whileHover={{ color: "#a855f7" }}
          >
            © {currentYear} Pham Nguyen Hoang Long. All rights reserved.
          </motion.div>
        </div>
      </div>
    </motion.footer>
  );
}
