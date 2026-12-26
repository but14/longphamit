"use client";

import Link from "next/link";
import { notFound } from "next/navigation";
import { useLanguage } from "@/contexts/LanguageContext";
import { usePortfolio } from "@/contexts/PortfolioContext";

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const { language } = useLanguage();
  const vi = language === "vi";
  const { projects, email } = usePortfolio();
  const project = projects.find((entry) => entry.slug === params.slug);
  if (!project) notFound();

  return <div className="journal-columns">
    <div className="journal-stack">
      <Link href="/projects" className="journal-text-link">← {vi ? "Tất cả dự án" : "All projects"}</Link>
      <article className="journal-panel">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {project.image && <img className="journal-cover" src={project.image} alt={project.title[language]} />}
        <div className="journal-pad journal-intro">
          <Link className="journal-label" href={`/projects?category=${encodeURIComponent(project.category)}`}>{project.category}</Link>
          <h1>{project.title[language]}</h1>
          <p className="journal-summary">{project.role[language]} · {project.year} · {project.team[language]}</p>
          <p>{project.description[language]}</p>
          {project.highlights?.length > 0 && <section id="highlights">
            <h2>{vi ? "Điểm nổi bật" : "Highlights"}</h2>
            <ul>{project.highlights.map((item) => <li key={item.en}>{item[language]}</li>)}</ul>
          </section>}
          <section id="technologies">
            <h2>{vi ? "Công nghệ" : "Technologies"}</h2>
            <div className="journal-chips">{project.tech.map((tech) => <Link href={`/projects?q=${encodeURIComponent(tech)}`} key={tech}>{tech}</Link>)}</div>
          </section>
          <h2 id="links">{vi ? "Liên kết" : "Links"}</h2>
          <div className="journal-contact">
            {project.link && <a href={project.link}>{vi ? "Xem dự án" : "Visit project"}</a>}
            {project.github && <a href={project.github}>GitHub</a>}
            {email && <a href={`mailto:${email}?subject=${encodeURIComponent(project.title[language])}`}>{vi ? "Trao đổi về dự án" : "Ask about this project"}</a>}
          </div>
        </div>
      </article>
    </div>
    <aside className="journal-topics">
      <h2>{vi ? "Mục lục" : "Contents"}</h2>
      <ol className="journal-panel journal-toc">
        {project.highlights?.length > 0 && <li><a href="#highlights">{vi ? "Điểm nổi bật" : "Highlights"}</a></li>}
        <li><a href="#technologies">{vi ? "Công nghệ" : "Technologies"}</a></li>
        <li><a href="#links">{vi ? "Liên kết" : "Links"}</a></li>
      </ol>
    </aside>
  </div>;
}
