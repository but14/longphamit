"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { usePortfolio } from "@/contexts/PortfolioContext";



function ProjectList({ initialQuery, initialCategory }: { initialQuery: string; initialCategory: string }) {
  const { language } = useLanguage();
  const vi = language === "vi";
  const { projects } = usePortfolio();
  const categories = Array.from(new Set(projects.map((project) => project.category)));
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const term = query.trim().toLocaleLowerCase();
  const matches = projects.filter((project) => {
    const text = [project.title[language], project.description[language], project.category, ...project.tech].join(" ").toLocaleLowerCase();
    return (!categories.includes(category) || category === project.category) && text.includes(term);
  });

  return <div className="journal-stack">
    <h1 className="journal-section-title">{vi ? "Dự án" : "Projects"}</h1>
    <div className="journal-panel journal-search"><label>
      <span>{vi ? "Tìm dự án" : "Find projects"}</span>
      <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={vi ? "Tên hoặc công nghệ…" : "Name or technology…"} />
    </label><Search size={19} aria-hidden="true" /></div>
    <div className="journal-category-strip">
      {["", ...categories].map((item) => <button key={item} type="button" aria-pressed={item === category} onClick={() => setCategory(item)}>{item || (vi ? "Tất cả" : "All")}</button>)}
    </div>
    {matches.length ? <div className="journal-panel journal-rows">
      {matches.map((project) => <Link className="journal-row" key={project.slug} href={`/projects/${project.slug}`}>
        <div><h3>{project.title[language]}</h3><p className="journal-summary">{project.category} · {project.year}</p></div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {project.image && <img src={project.image} alt="" loading="lazy" />}
      </Link>)}
    </div> : <p className="journal-panel journal-pad" role="status">{vi ? "Không tìm thấy dự án phù hợp." : "No matching projects."}</p>}
  </div>;
}

function ProjectParams() {
  const params = useSearchParams();
  const query = params.get("q") || "";
  const category = params.get("category") || "";
  return <ProjectList key={JSON.stringify([query, category])} initialQuery={query} initialCategory={category} />;
}

export default function ProjectsPage() {
  return <Suspense fallback={<ProjectList initialQuery="" initialCategory="" />}><ProjectParams /></Suspense>;
}
