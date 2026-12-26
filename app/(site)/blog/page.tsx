"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { JournalTopics, PostEntry, PostStatus, useJournalPosts } from "@/components/JournalPosts";
import { useLanguage } from "@/contexts/LanguageContext";
import type { BlogPost } from "@/sanity/queries";

function Archive() {
  const tag = useSearchParams().get("tag");
  const { language } = useLanguage();
  const vi = language === "vi";
  const { posts, status } = useJournalPosts();
  const tags = Array.from(new Set(posts.flatMap((post) => post.tags || [])));
  const filtered = tag ? posts.filter((post) => post.tags?.includes(tag)) : posts;
  const years = new Map<string, BlogPost[]>();

  for (const post of filtered) {
    const year = String(new Date(post.publishedAt || post._createdAt).getUTCFullYear());
    const label = year === "NaN" ? (vi ? "Chưa rõ ngày" : "Undated") : year;
    years.set(label, [...(years.get(label) || []), post]);
  }

  return <div className={tag ? "journal-columns" : undefined}>
    <div className="journal-stack">
      <h1 className="journal-section-title">{tag || (vi ? "Lưu trữ bài viết" : "Post archive")}</h1>
      {tag && <Link className="journal-text-link" href="/blog">{vi ? "Tất cả bài viết" : "All posts"}</Link>}
      {!tag && tags.length > 0 && <nav className="journal-category-strip" aria-label={vi ? "Chủ đề" : "Topics"}>
        {tags.map((topic) => <Link href={`/blog?tag=${encodeURIComponent(topic)}`} key={topic}>{topic}</Link>)}
      </nav>}
      {Array.from(years).map(([year, entries]) => <section key={year}>
        <h2 className="journal-section-title">{year}</h2>
        <div className="journal-panel journal-rows">{entries.map((post) => <PostEntry key={post._id} post={post} compact />)}</div>
      </section>)}
      {!filtered.length && <PostStatus status={status} />}
    </div>
    {tag && <JournalTopics posts={posts} />}
  </div>;
}

export default function BlogPage() {
  return <Suspense fallback={<PostStatus status="loading" />}><Archive /></Suspense>;
}
