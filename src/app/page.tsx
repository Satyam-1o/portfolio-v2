import Image from "next/image";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { Bio } from "@/components/bio";
import { Activity } from "@/components/activity";
import { SocialLinks } from "@/components/socials";
import { site } from "@/content/site";

const linkClass =
  "text-fg underline-offset-4 transition-colors hover:text-accent hover:underline hover:decoration-accent/40";

export default function AboutPage() {
  return (
    <PageShell title={site.name} subtitle={site.role}>
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-14">
        <div className="min-w-0 lg:max-w-[680px]">
          <Bio />

          <section className="mt-9" aria-labelledby="highlights">
            <h2 id="highlights" className="text-[13.5px] font-bold text-fg">
              highlights
            </h2>
            <ul className="mt-4 space-y-2.5 text-[13px] leading-[1.7] text-fg/65 sm:text-[13.5px]">
              {/*<li className="flex gap-2.5">
                <span className="shrink-0 text-dim" aria-hidden="true">
                  •
                </span>
                <p>
                  <strong className="font-semibold text-fg">
                    AWS Certified Solutions Architect
                  </strong>{" "}
                  — associate.
                </p>
              </li>
              <li className="flex gap-2.5">
                <span className="shrink-0 text-dim" aria-hidden="true">
                  •
                </span>
                <p>
                  <strong className="font-semibold text-fg">
                    AWS Certified Cloud Practitioner
                  </strong>{" "}
                  — foundational.
                </p>
              </li>*/}
              {/*<li className="flex gap-2.5">
                <span className="shrink-0 text-dim" aria-hidden="true">
                  •
                </span>
                <p>
                  pursuing{" "}
                  <strong className="font-semibold text-fg">b.tech cse</strong>{" "}
                  at KIET · CGPA{" "}
                  <strong className="font-semibold text-fg">8.5</strong> · into{" "}
                  <strong className="font-semibold text-fg">aiml</strong>{" "}
                  &amp;{" "}
                  <strong className="font-semibold text-fg">devops</strong>.
                </p>
              </li>*/}
              <li className="flex gap-2.5">
                <span className="shrink-0 text-dim" aria-hidden="true">
                  •
                </span>
                <p>
                  building{" "}
                  <strong className="font-semibold text-fg">boombox</strong> —{" "}
                  <a
                    href="https://boombox.satyyam.me"
                    target="_blank"
                    rel="noreferrer"
                    className={linkClass}
                  >
                    boombox.satyyam.me ↗
                  </a>
                </p>
              </li>
              <li className="flex gap-2.5">
                <span className="shrink-0 text-dim" aria-hidden="true">
                  •
                </span>
                <p>
                  building{" "}
                  <strong className="font-semibold text-fg">blur</strong> — name
                  the film through the blur —{" "}
                  <a
                    href="https://blur.satyyam.me"
                    target="_blank"
                    rel="noreferrer"
                    className={linkClass}
                  >
                    blur.satyyam.me ↗
                  </a>
                </p>
              </li>
              <li className="flex gap-2.5">
                <span className="shrink-0 text-dim" aria-hidden="true">
                  •
                </span>
                <p>
                  wrote{" "}
                  <strong className="font-semibold text-fg">
                    share audio across multiple bluetooth headphones on linux
                  </strong>{" "}
                  —{" "}
                  <Link
                    href="/writings/share-audio-two-bluetooth-headphones-pipewire"
                    className={linkClass}
                  >
                    read it ↗
                  </Link>
                </p>
              </li>
            </ul>
          </section>

          <div className="relative mt-5 aspect-[2.2/1] overflow-hidden rounded-[6px] border border-line bg-[#04121c] lg:aspect-[2.45/1] [@media(max-height:860px)]:aspect-[3/1]">
            <Image
              src="/images/knight-at-the-crossroads.jpg"
              alt="A knight resting by the water — Knight at the Crossroads by Viktor Vasnetsov"
              fill
              sizes="(min-width: 1024px) 680px, 100vw"
              className="duotone scale-[1.02] object-cover"
              priority
            />
            <div className="pointer-events-none absolute inset-0 bg-[#1175aa] opacity-75 mix-blend-color" />
            <div className="pointer-events-none absolute inset-0 bg-[#031320]/25" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(1,8,15,0.62)_100%)]" />
            <div className="pointer-events-none absolute inset-0 opacity-25 [background-image:repeating-linear-gradient(0deg,rgba(0,0,0,0.35)_0px,rgba(0,0,0,0.35)_1px,transparent_1px,transparent_3px)]" />
          </div>
        </div>

        <aside className="border-t border-line pt-9 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <Activity />

          <div className="mt-12 flex flex-wrap items-center gap-2">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3.5 py-1.5 text-[11px] text-accent-soft transition-colors hover:border-accent/60"
            >
              <span className="size-1.5 rounded-full bg-[#48d68b]" />
              Open to opportunities
            </a>
            <span className="rounded-full border border-line px-3.5 py-1.5 text-[11px] text-muted">
              {site.timezone}
            </span>
          </div>

          <SocialLinks className="mt-6" />
        </aside>
      </div>
    </PageShell>
  );
}
