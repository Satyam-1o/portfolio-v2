import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageShell, SectionLabel } from "@/components/page-shell";
import { formatPostDate, posts } from "@/content/posts";

export const metadata: Metadata = {
  title: "writing",
};

export default function WritingsPage() {
  return (
    <PageShell title="writing" subtitle="thoughts and learnings">
      <section aria-labelledby="posts">
        <SectionLabel className="mb-6">
          <span id="posts">posts</span>
        </SectionLabel>

        <ul className="space-y-4">
          {posts.map((post) => (
            <li key={post.slug}>
              <Link
                href={`/writings/${post.slug}`}
                className="group block rounded-[10px] border border-line bg-panel p-6 transition-colors hover:border-line-strong sm:p-8"
              >
                <div className="flex items-start justify-between gap-6">
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-[0.17em] text-muted">
                      {formatPostDate(post.date)} · {post.readingTime}
                    </p>
                    <h2 className="mt-3 text-[22px] font-bold leading-[1.3] tracking-[-0.02em] text-fg sm:text-[26px]">
                      {post.title}
                    </h2>
                    <p className="mt-3 max-w-[560px] text-[13px] leading-[1.8] text-fg/65">
                      {post.summary}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="mt-1 size-4 shrink-0 text-dim transition-colors group-hover:text-accent"
                    strokeWidth={2}
                  />
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-8 text-[11.5px] lowercase text-dim">
          more posts on the way.
        </p>
      </section>
    </PageShell>
  );
}
