"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CalendarDays, Hash, Search, Tag } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import type { BlogPost } from "@/sanity/queries";
import { usePortfolio } from "@/contexts/PortfolioContext";

export function useJournalPosts() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    let active = true;
    fetch("/api/posts").then((response) => {
      if (!response.ok) throw new Error("Could not load posts");
      return response.json() as Promise<BlogPost[]>;
    }).then((result) => {
      if (active) {
        setPosts(result.filter((post) => post.slug?.current));
        setStatus("ready");
      }
    }).catch(() => { if (active) setStatus("error"); });
    return () => { active = false; };
  }, []);

  return { posts, status };
}

export function PostStatus({ status }: { status: ReturnType<typeof useJournalPosts>["status"] }) {
  const vi = useLanguage().language === "vi";
  return <p className="journal-panel journal-pad" role="status">{
    status === "loading" ? (vi ? "Đang tải bài viết…" : "Loading posts…")
      : status === "error" ? (vi ? "Không tải được bài viết." : "Could not load posts.")
      : (vi ? "Chưa có bài viết phù hợp." : "No matching posts.")
  }</p>;
}

export function PostSearch({ initial = "" }: { initial?: string }) {
  const vi = useLanguage().language === "vi";
  return (
    <form action="/search" role="search" className="journal-panel journal-search">
      <label><span>{vi ? "Tìm kiếm" : "Search"}</span><input name="q" type="search" defaultValue={initial} placeholder={vi ? "Nhập từ khóa…" : "Type a keyword…"} /></label>
      <button type="submit" aria-label={vi ? "Tìm kiếm" : "Search"}><Search size={19} /></button>
    </form>
  );
}

export function JournalTopics({ posts }: { posts: BlogPost[] }) {
  const vi = useLanguage().language === "vi";
  const { projects } = usePortfolio();
  const categories = Array.from(new Set(projects.map((project) => project.category)));
  const tags = Array.from(new Set(posts.flatMap((post) => post.tags || [])));
  const projectTags = Array.from(new Set(projects.flatMap((project) => project.tech))).slice(0, 12);

  return <aside className="journal-topics">
    <PostSearch />
    <section><Hash size={27} /><h2>{vi ? "Danh mục dự án" : "Project categories"}</h2>
      <div className="journal-chips">{categories.map((category) => <Link key={category} href={`/projects?category=${encodeURIComponent(category)}`}>{category}</Link>)}</div>
    </section>
    <section><Tag size={25} /><h2>{vi ? "Chủ đề" : "Topics"}</h2>
      <div className="journal-chips">{(tags.length ? tags : projectTags).map((tag) => <Link key={tag} href={tags.length ? `/blog?tag=${encodeURIComponent(tag)}` : `/projects?q=${encodeURIComponent(tag)}`}>{tag}</Link>)}</div>
    </section>
  </aside>;
}

export function PostDate({ post }: { post: BlogPost }) {
  const { language } = useLanguage();
  const date = new Date(post.publishedAt || post._createdAt);
  if (Number.isNaN(date.valueOf())) return null;
  return <time dateTime={date.toISOString()}>{new Intl.DateTimeFormat(language, { dateStyle: "medium", timeZone: "UTC" }).format(date)}</time>;
}

export function PostEntry({ post, compact = false }: { post: BlogPost; compact?: boolean }) {
  const { language } = useLanguage();
  const title = post.title?.[language] || post.title?.en || post.title?.vi;
  const href = `/blog/${encodeURIComponent(post.slug.current)}`;
  const cover = post.coverImage?.url || post.coverImage?.asset?.url;
  if (compact) return <Link href={href} className="journal-row">
    <div><h3>{title}</h3><PostDate post={post} /></div>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    {cover && <img src={cover} alt="" loading="lazy" />}
  </Link>;
  return <article className="journal-panel journal-post">
    {cover && <Link href={href} tabIndex={-1} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="journal-cover" src={cover} alt="" loading="lazy" />
    </Link>}
    <div className="journal-pad">
      {post.tags?.[0] && <Link className="journal-label" href={`/blog?tag=${encodeURIComponent(post.tags[0])}`}>{post.tags[0]}</Link>}
      <h3><Link href={href}>{title}</Link></h3>
      <p>{post.excerpt?.[language] || post.excerpt?.en || post.excerpt?.vi}</p>
      <div className="journal-date"><CalendarDays size={16} /><PostDate post={post} /></div>
    </div>
  </article>;
}
