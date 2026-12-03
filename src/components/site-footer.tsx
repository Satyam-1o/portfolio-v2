import Link from "next/link";
import { site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="mt-24 flex flex-col gap-3 border-t border-line py-7 text-[10.5px] text-dim sm:flex-row sm:items-center sm:justify-between">
      <p>
        © {new Date().getFullYear()} {site.name}
      </p>
      <p>
        design inspired by{" "}
        <a
          href="https://www.adityalogs.xyz/"
          target="_blank"
          rel="noreferrer"
          className="transition-colors hover:text-fg"
        >
          adityalogs.xyz
        </a>
      </p>
      <div className="flex items-center gap-5">
        <a
          href={site.github.url}
          target="_blank"
          rel="noreferrer"
          className="transition-colors hover:text-fg"
        >
          github ↗
        </a>
        <a
          href={site.x}
          target="_blank"
          rel="noreferrer"
          className="transition-colors hover:text-fg"
        >
          x ↗
        </a>
        <Link
          href={`mailto:${site.email}`}
          className="transition-colors hover:text-fg"
        >
          email
        </Link>
      </div>
    </footer>
  );
}
