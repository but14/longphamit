"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { PostEntry, PostSearch, PostStatus, useJournalPosts } from "@/components/JournalPosts";
import { useLanguage } from "@/contexts/LanguageContext";

function Results() {
  const query = useSearchParams().get("q")?.trim() || "";
  const { language } = useLanguage();
  const vi = language === "vi";
  const { posts, status } = useJournalPosts();
  const terms = query.toLocaleLowerCase().split(/\s+/);
  const matches = posts.filter((post) => {
    const text = [post.title?.vi, post.title?.en, post.excerpt?.vi, post.excerpt?.en, ...(post.tags || [])].join(" ").toLocaleLowerCase();
    return terms.every((term) => text.includes(term));
  });

  return <div className="journal-stack">
    <PostSearch key={query} initial={query} />
    {query && <section aria-label={vi ? "Kết quả tìm kiếm" : "Search results"}>
      {status === "ready" && matches.length > 0
        ? <div className="journal-panel journal-rows">{matches.map((post) => <PostEntry key={post._id} post={post} compact />)}</div>
        : <PostStatus status={status} />}
    </section>}
  </div>;
}

export default function SearchPage() {
  return <Suspense fallback={<PostSearch />}><Results /></Suspense>;
}
