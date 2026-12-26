"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CalendarDays } from "lucide-react";
import BlogContent from "@/components/BlogContent";
import { PostDate } from "@/components/JournalPosts";
import { useLanguage } from "@/contexts/LanguageContext";
import type { BlogPost } from "@/sanity/queries";

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  return <Article key={params.slug} slug={params.slug} />;
}

function Article({ slug }: { slug: string }) {
  const { language } = useLanguage();
  const vi = language === "vi";
  const [post, setPost] = useState<BlogPost | null>();
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(`/api/posts?slug=${encodeURIComponent(slug)}`).then((response) => {
      if (!response.ok) throw new Error("Could not load the post");
      return response.json() as Promise<BlogPost | null>;
    }).then((result) => {
      if (active) setPost(result?.isDraft ? null : result);
    }).catch(() => { if (active) setError(true); });
    return () => { active = false; };
  }, [slug]);

  const back = <Link className="journal-text-link" href="/blog">← {vi ? "Lưu trữ bài viết" : "Post archive"}</Link>;

  if (!post) return <div className="journal-stack">
    {back}
    <p className="journal-panel journal-pad" role="status">{error ? (vi ? "Không tải được bài viết." : "Could not load the post.")
      : post === undefined ? (vi ? "Đang tải bài viết…" : "Loading post…")
      : (vi ? "Không tìm thấy bài viết." : "Post not found.")}</p>
  </div>;

  const title = post.title?.[language] || post.title?.en || post.title?.vi;
  const content = [post.content?.[language], post.content?.vi, post.content?.en].find((blocks) => blocks?.length) || [];
  const headings = content.filter((block) => block._type === "block" && /^h[1-4]$/.test(block.style))
    .map((block) => ({ key: block._key, title: block.children?.map((child: { text?: string }) => child.text || "").join("") }))
    .filter((heading) => heading.key && heading.title);
  const cover = post.coverImage?.url || post.coverImage?.asset?.url;

  return <div className="journal-columns">
    <div className="journal-stack">
      <article className="journal-panel journal-post">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {cover && <img src={cover} alt={post.coverImage?.alt || ""} className="journal-cover" />}
        <div className="journal-pad">
          <div className="journal-chips">{post.tags?.map((tag) => <Link className="journal-label" href={`/blog?tag=${encodeURIComponent(tag)}`} key={tag}>{tag}</Link>)}</div>
          <h1 className="journal-heading">{title}</h1>
          <p className="journal-summary">{post.excerpt?.[language] || post.excerpt?.en || post.excerpt?.vi}</p>
          <div className="journal-date"><CalendarDays size={16} /><PostDate post={post} /></div>
          <div className="journal-prose"><BlogContent content={content} /></div>
        </div>
      </article>
      {back}
    </div>
    {headings.length > 0 && <aside className="journal-topics">
      <h2>{vi ? "Mục lục" : "Table of contents"}</h2>
      <ol className="journal-panel journal-toc">{headings.map((heading) => <li key={heading.key}><a href={`#section-${heading.key}`}>{heading.title}</a></li>)}</ol>
    </aside>}
  </div>;
}
