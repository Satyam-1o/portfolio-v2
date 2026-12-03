import Link from "next/link";
import { Nav } from "./nav";

export function SiteHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <header className="flex flex-col gap-6 pb-10 pt-8 sm:flex-row sm:items-center sm:justify-between sm:gap-10 sm:pb-8 sm:pt-6">
      <Link href="/" className="group w-fit">
        <h1 className="text-[30px] font-bold leading-none tracking-[-0.03em] text-fg lowercase transition-colors group-hover:text-fg sm:text-[40px]">
          {title}
        </h1>
        <p className="mt-2.5 text-[11.5px] lowercase text-muted sm:text-[12px]">
          {subtitle}
        </p>
      </Link>
      <Nav />
    </header>
  );
}
