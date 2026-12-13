import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { PostBody } from "@/components/post-body";
import { formatPostDate, posts } from "@/content/posts";

type PostPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((entry) => entry.slug === slug);

  if (!post) return {};

  return {
    title: post.title,
    description: post.summary,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.summary,
      publishedTime: post.date,
    },
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = posts.find((entry) => entry.slug === slug);

  if (!post) notFound();

  return (
    <PageShell title="writing" subtitle="thoughts and learnings">
      <article className="border-t border-line pt-8">
        <Link
          href="/writings"
          className="inline-flex items-center gap-2 text-[11.5px] lowercase text-muted transition-colors hover:text-fg"
        >
          <ArrowLeft className="size-3" strokeWidth={2} />
          all writing
        </Link>

        <h1 className="mt-7 max-w-[720px] text-[28px] font-bold leading-[1.25] tracking-[-0.03em] text-fg sm:text-[38px]">
          {post.title}
        </h1>

        <p className="mt-4 text-[11px] uppercase tracking-[0.17em] text-muted">
          {formatPostDate(post.date)} · {post.readingTime}
        </p>

        <div className="mt-10 max-w-[680px]">
          <PostBody blocks={post.blocks} />
        </div>
      </article>
    </PageShell>
  );
}
