"use client";
import Image from "next/image";
import { Github, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import profile from "@/data/profile.json";
import { motion } from "framer-motion";

interface ProfileHeaderProps {
  t: (key: string) => string;
  getProfileValue: (obj: any) => string;
}

export default function ProfileHeader({
  t,
  getProfileValue,
}: ProfileHeaderProps) {
  const { language } = useLanguage();

  return (
    <div className="relative w-full rounded-3xl border border-white/[0.06] bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-6 md:p-8 shadow-[0_0_0_1px_rgba(255,255,255,0.06)] overflow-hidden">
      {/* Huge Background Watermark Text */}
      <div className="absolute -left-4 -top-8 text-8xl md:text-[9rem] font-bold text-white/[0.015] select-none pointer-events-none z-0 font-sans uppercase">
        {getProfileValue(profile.name).split(" ").pop()}
      </div>

      <div className="flex flex-col md:flex-row justify-between gap-6 relative z-10">
        {/* Info Column */}
        <div className="flex-grow space-y-4 max-w-xl">
          <div className="space-y-1">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white leading-none">
              {getProfileValue(profile.name)}
            </h1>
            <p className="text-lg text-emerald-400 font-medium">
              {getProfileValue(profile.role)}
            </p>
          </div>
        </div>

        {/* Location display on the top-right */}
        <div className="flex items-center gap-1.5 text-sm text-neutral-400 font-mono self-start md:text-right">
          <MapPin size={14} className="text-emerald-400" />
          <span>Ho Chi Minh City, VN</span>
        </div>
      </div>

      {/* Avatar Picture Column (Floating in desktop) */}
      <div className="flex justify-center md:absolute md:right-16 md:-top-12 md:z-20 mt-6 md:mt-0">
        <motion.div 
          className="relative w-40 h-40 md:w-48 md:h-48 rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-neutral-900"
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.3 }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#050605] via-transparent to-transparent z-10 opacity-60" />
          <Image
            src={profile.avatar?.url || "/images/avatar.jpg"}
            alt={getProfileValue(profile.name)}
            fill
            className="object-cover grayscale contrast-125 brightness-95 hover:grayscale-0 transition-all duration-500"
            priority
          />
        </motion.div>
      </div>

      {/* Contact Capsule Bar */}
      <div className="w-full mt-8 md:mt-12 py-3 px-6 rounded-full border border-emerald-500/10 bg-[#050605]/80 backdrop-blur-md flex flex-col md:flex-row items-center justify-between gap-4 relative z-10 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]">
        {/* Left Side Contacts */}
        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 text-sm text-neutral-300">
          <a href="tel:+84909123456" className="flex items-center gap-2 hover:text-emerald-400 transition-colors">
            <Phone size={14} className="text-emerald-400" />
            <span>+84 (9xx) xxx-xxx</span>
          </a>
          <a href={`mailto:${profile.contacts.email}`} className="flex items-center gap-2 hover:text-emerald-400 transition-colors">
            <Mail size={14} className="text-emerald-400" />
            <span>{profile.contacts.email}</span>
          </a>
        </div>

        {/* Right Side Socials */}
        <div className="flex items-center gap-3">
          {profile.contacts.linkedin && (
            <a 
              href={profile.contacts.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-xs font-semibold px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 hover:bg-emerald-500/25 hover:border-emerald-500/40 transition-all shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]"
            >
              <Linkedin size={12} />
              <span>LinkedIn</span>
            </a>
          )}
          {profile.contacts.github && (
            <a 
              href={profile.contacts.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-xs font-semibold px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-neutral-300 hover:bg-white/[0.08] hover:text-white transition-all shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]"
            >
              <Github size={12} />
              <span>GitHub</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}