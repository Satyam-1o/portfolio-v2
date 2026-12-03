import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";

export function PageShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-[1200px] flex-col px-5 sm:px-8">
      <SiteHeader title={title} subtitle={subtitle} />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}

export function SectionLabel({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={cn(
        "flex items-center gap-4 text-[10px] font-medium uppercase tracking-[0.17em] text-muted",
        className,
      )}
    >
      <span className="shrink-0">{children}</span>
      <span className="h-px flex-1 bg-line" aria-hidden="true" />
    </h2>
  );
}
