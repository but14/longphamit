"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";

import { usePathname } from "next/navigation";
import { Archive, Briefcase, FileText, Github, Home, Linkedin, Mail, Menu, Moon, Search, Star, Sun } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { usePortfolio } from "@/contexts/PortfolioContext";



export default function JournalShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const profile = usePortfolio();
  const { language, setLanguage } = useLanguage();
  const vi = language === "vi";
  const [open, setOpen] = useState(false);
  const [light, setLight] = useState(false);

  useEffect(() => setLight(localStorage.getItem("portfolio-theme") === "light"), []);

  const links = [
    ["/", vi ? "Trang chủ" : "Home", Home],
    ["/blog", vi ? "Bài viết" : "Posts", Archive],
    ["/search", vi ? "Tìm kiếm" : "Search", Search],
    ["/projects", vi ? "Dự án" : "Projects", Briefcase],
    ["/selected-projects", vi ? "Dự án tiêu biểu" : "Selected projects", Star],
  ] as const;

  return (
    <div className="journal" data-theme={light ? "light" : "dark"} lang={language}>
      <div className="journal-layout">
        <aside className="journal-sidebar">
          <div className="journal-identity">
            <Link href="/" aria-label={profile.name[language]}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={profile.avatar} alt={profile.avatarAlt[language]} width={100} height={100} />
            </Link>
            <div>
              <Link className="journal-name" href="/">{profile.name[language]}</Link>
              <p>{profile.role[language]}</p>
            </div>
            <button className="journal-menu" type="button" aria-label={vi ? "Menu điều hướng" : "Navigation menu"} aria-expanded={open} aria-controls="journal-navigation" onClick={() => setOpen(!open)}><Menu size={22} /></button>
          </div>
          <div id="journal-navigation" className="journal-navigation" data-open={open}>
            <div className="journal-social">
              {profile.github && <a href={profile.github} aria-label="GitHub"><Github size={19} /></a>}
              {profile.linkedin && <a href={profile.linkedin} aria-label="LinkedIn"><Linkedin size={19} /></a>}
              {profile.email && <a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={19} /></a>}
            </div>
            <nav aria-label={vi ? "Điều hướng" : "Navigation"}>
              {links.map(([href, label, Icon]) => {
                const active = pathname === href || (href !== "/" && pathname.startsWith(href + "/"));
                return <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={active ? "page" : undefined}><Icon size={18} />{label}</Link>;
              })}
              <a href={profile.resume}><FileText size={18} />CV</a>
            </nav>
            <div className="journal-preferences">
              <button type="button" aria-pressed={light} onClick={() => {
                localStorage.setItem("portfolio-theme", light ? "dark" : "light");
                setLight(!light);
              }}>{light ? <Sun size={17} /> : <Moon size={17} />}{light ? (vi ? "Giao diện sáng" : "Light mode") : (vi ? "Giao diện tối" : "Dark mode")}</button>
              <div className="journal-languages" aria-label={vi ? "Ngôn ngữ" : "Language"}>
                <button type="button" aria-pressed={vi} onClick={() => setLanguage("vi")}>VI</button>
                <button type="button" aria-pressed={!vi} onClick={() => setLanguage("en")}>EN</button>
              </div>
            </div>
          </div>
        </aside>
        <div className="journal-body">
          <main id="main-content">{children}</main>
          <footer className="journal-footer">© {new Date().getFullYear()} {profile.name[language]}</footer>
        </div>
      </div>
    </div>
  );
}
