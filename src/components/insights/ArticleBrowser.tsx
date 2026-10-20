"use client";

import { useMemo, useState } from "react";
import type { Article } from "@/lib/article";
import { InsightCard } from "@/components/ui/InsightCard";

type Lite = Omit<Article, "html" | "toc">;

/** Category + text filter. Articles are server-rendered into the page; this only filters what is shown. */
export function ArticleBrowser({ articles, categories }: { articles: Lite[]; categories: readonly string[] }) {
  const [cat, setCat] = useState<string>("All");
  const [q, setQ] = useState("");
  const used = categories.filter((c) => articles.some((a) => a.category === c));
  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    return articles.filter(
      (a) =>
        (cat === "All" || a.category === cat) &&
        (!term || `${a.title} ${a.dek} ${a.tags.join(" ")}`.toLowerCase().includes(term)),
    );
  }, [articles, cat, q]);

  return (
    <div>
      <h2 className="sr-only">Articles</h2>
      <div className="flex flex-col gap-6 border-b border-ink pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          {["All", ...used].map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={cat === c}
              onClick={() => setCat(c)}
              className={`min-h-10 rounded-full border px-4 text-sm font-medium transition-colors ${
                cat === c ? "border-ink bg-ink text-paper" : "border-ink/25 hover:border-ink"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <label className="relative block lg:w-72">
          <span className="sr-only">Search insights</span>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search insights"
            className="min-h-11 w-full rounded-full border border-ink/25 bg-transparent px-5 text-base outline-none placeholder:text-mute-light focus:border-ink"
          />
        </label>
      </div>
      <p className="sr-only" aria-live="polite">
        {list.length} {list.length === 1 ? "article" : "articles"} shown
      </p>
      {list.length ? (
        <div className="mt-12 grid gap-x-10 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
          {list.map((a) => (
            <InsightCard key={a.slug} a={{ ...a, html: "", toc: [] }} />
          ))}
        </div>
      ) : (
        <p className="py-16 text-lede text-mute-light">Nothing matches that filter yet.</p>
      )}
    </div>
  );
}
