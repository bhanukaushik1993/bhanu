import Link from "next/link";
import Image from "next/image";
import { formatDate, type Article } from "@/lib/article";
import { Arrow } from "./Arrow";

/** Published (or preview-draft) article card. */
export function InsightCard({ a }: { a: Article }) {
  return (
    <article className="group relative flex h-full flex-col border-t border-ink pt-6">
      {a.image && (
        <div className="relative mb-6 aspect-[16/9] overflow-hidden bg-paper-2">
          <Image
            src={a.image.src}
            alt=""
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            className="object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
          />
        </div>
      )}
      <p className="eyebrow flex flex-wrap gap-x-3 text-mute-light">
        <span className="text-ink">{a.category}</span>
        {a.status === "sample" ? (
          <span className="rounded-full bg-lime px-2 text-ink">Sample</span>
        ) : a.publishedAt ? (
          <time dateTime={a.publishedAt}>{formatDate(a.publishedAt)}</time>
        ) : (
          <span>Draft</span>
        )}
      </p>
      <h3 className="mt-4 font-display text-[clamp(1.4rem,1.2rem+0.6vw,1.75rem)] leading-[1.15]">
        <Link href={`/insights/${a.slug}`} className="after:absolute after:inset-0">
          <span className="link-underline">{a.title}</span>
        </Link>
      </h3>
      <p className="mt-4 text-mute-light">{a.dek}</p>
      <p className="mt-auto flex items-center justify-between pt-8 text-sm font-medium">
        <span>{a.readingMinutes} min read</span>
        <Arrow className="size-5 transition-transform duration-500 group-hover:translate-x-1" />
      </p>
    </article>
  );
}

/** Working title shown before an article exists. Not a link: nothing to read yet. */
export function UpcomingRow({ a, index }: { a: Pick<Article, "title" | "category">; index: number }) {
  return (
    <li className="reveal group grid grid-cols-[2.5rem_1fr] items-baseline gap-4 border-b border-line-light py-6 md:grid-cols-[4rem_1fr] md:gap-6">
      <span className="font-display text-2xl text-mute-light">0{index}</span>
      <div>
        <p className="font-display text-[clamp(1.5rem,1.2rem+1vw,2.2rem)] leading-tight transition-transform duration-500 ease-[var(--ease-out-expo)] md:group-hover:translate-x-2">
          {a.title}
        </p>
        <p className="mt-3 flex flex-wrap items-center gap-3 text-sm text-mute-light">
          <span className="rounded-full border border-ink/25 px-3 py-0.5 text-xs font-semibold uppercase tracking-wider text-ink">
            In progress
          </span>
          {a.category}
        </p>
      </div>
    </li>
  );
}
