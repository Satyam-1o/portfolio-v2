import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "writing",
};

export default function WritingsPage() {
  return (
    <PageShell title="writing" subtitle="thoughts and learnings">
      <section className="min-h-[46vh] border-t border-line pt-12">
        <p className="text-[10px] uppercase tracking-[0.17em] text-muted">
          coming soon
        </p>
        <h2 className="mt-5 max-w-[600px] text-[26px] font-bold leading-[1.3] tracking-[-0.03em] text-fg sm:text-[34px]">
          writing is on the way.
        </h2>
        <p className="mt-5 max-w-[480px] text-[13px] leading-[1.85] text-fg/65">
          i&apos;m working on a few posts about building software, learning in
          public, and the things i&apos;m figuring out along the way.
        </p>
        <a
          href={site.github.url}
          target="_blank"
          rel="noreferrer"
          className="mt-9 inline-flex items-center gap-2 rounded-full border border-line bg-panel px-4 py-2 text-[12px] font-semibold lowercase text-fg transition-colors hover:border-line-strong hover:text-accent"
        >
          follow along on github
          <ArrowUpRight className="size-3.5 text-dim" strokeWidth={2} />
        </a>
      </section>
    </PageShell>
  );
}
