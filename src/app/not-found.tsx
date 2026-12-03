import Link from "next/link";
import { PageShell } from "@/components/page-shell";

export default function NotFound() {
  return (
    <PageShell title="404" subtitle="page not found">
      <div className="flex flex-col items-start gap-5 py-16">
        <p className="max-w-[420px] text-[12.5px] leading-relaxed text-muted">
          this page took a wrong turn at the crossroads. the rest of the site is
          still where you left it.
        </p>
        <Link
          href="/"
          className="rounded-full border border-accent/30 bg-accent/10 px-3.5 py-1.5 text-[11px] text-accent-soft transition-colors hover:border-accent/60"
        >
          back home
        </Link>
      </div>
    </PageShell>
  );
}