"use client";

import Link from "next/link";
import { JournalTopics, PostEntry, PostStatus, useJournalPosts } from "@/components/JournalPosts";
import { useLanguage } from "@/contexts/LanguageContext";
import { usePortfolio } from "@/contexts/PortfolioContext";

export default function Home() {
  const { language } = useLanguage();
  const vi = language === "vi";
  const profile = usePortfolio();
  const { posts, status } = useJournalPosts();

  return <div className="journal-columns">
    <div className="journal-stack">
      <article className="journal-panel journal-pad journal-intro">
        <h1>{profile.greeting[language]}</h1>
        {profile.introduction[language].split(/\n\s*\n/).filter(Boolean).map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        <p className="journal-inline">
          <a href={profile.resume}>CV</a> · <Link href="/blog">Blog</Link>
          {profile.linkedin && <> · <a href={profile.linkedin}>LinkedIn</a></>}
          {profile.github && <> · <a href={profile.github}>GitHub</a></>}
        </p>

        <h2>{vi ? "Dự án" : "Projects"}</h2>
        <ul>{profile.projects.slice(0, 4).map((project) => <li key={project.slug}><Link href={`/projects/${project.slug}`}>{project.title[language]}</Link> — {project.description[language].split(/(?<=[.!?])\s+/)[0]}</li>)}</ul>
        <p><Link href="/projects">{vi ? "Xem tất cả dự án" : "All projects"}</Link> · <Link href="/selected-projects">{vi ? "Dự án tiêu biểu" : "Selected projects"}</Link></p>

        <h2>{vi ? "Bài viết và nghiên cứu" : "Writing and research"}</h2>
        <ul>
          {posts.slice(0, 3).map((post) => <li key={post._id}><Link href={`/blog/${encodeURIComponent(post.slug.current)}`}>{post.title?.[language] || post.title?.en || post.title?.vi}</Link></li>)}
          {profile.research.map((item) => <li key={item.link}><a href={item.link}>{item.title[language]}</a> ({item.year})</li>)}
        </ul>
        {profile.email && <section id="contact-form"><h2>{vi ? "Liên hệ" : "Contact"}</h2>
        <p><a href={`mailto:${profile.email}`}>{profile.email}</a></p></section>}
      </article>
      <section className="journal-stack" aria-labelledby="latest-posts">
        <h2 className="journal-section-title" id="latest-posts">{vi ? "Bài viết mới" : "Latest posts"}</h2>
        {posts.length ? posts.slice(0, 6).map((post) => <PostEntry key={post._id} post={post} />) : <PostStatus status={status} />}
      </section>
    </div>
    <JournalTopics posts={posts} />
  </div>;
}
