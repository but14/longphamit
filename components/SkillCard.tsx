"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import SpotlightCard from "@/components/SpotlightCard";

interface SkillCardProps {
  category: string;
  items: string[];
  icon?: React.ReactNode;
  color?: string;
}

export default function SkillCard({ category, items, icon, color = "blue-500" }: SkillCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <SpotlightCard className="h-full">
      <motion.div 
        className="p-5 h-full"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        whileHover={{ y: -4 }}
      >
        <h3 className="font-semibold mb-4 flex items-center gap-2">
          {icon && <span className={`text-${color}`}>{icon}</span>}
          {category}
        </h3>
        <div className="flex flex-wrap gap-2">
          {items.map((item, i) => (
            <motion.span
              key={i}
              className={`bg-white/[0.03] px-3 py-1 rounded-lg text-sm hover:bg-white/[0.08] transition-colors border border-white/[0.06] hover:border-[#5E6AD2]/50`}
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.05 * i, duration: 0.3 }}
            >
              {item}
            </motion.span>
          ))}
        </div>
      </motion.div>
    </SpotlightCard>
  );
}