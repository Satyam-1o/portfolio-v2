import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageShell, SectionLabel } from "@/components/page-shell";
import {
  certificates,
  currentlyLearning,
  education,
  site,
  techStack,
} from "@/content/site";

export const metadata: Metadata = {
  title: "education",
  description:
    "Degrees, coursework, certifications, and the things I keep learning.",
};

export default function EducationPage() {
  return (
    <PageShell title="education" subtitle="where i've learned">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-14">
        <section className="min-w-0 lg:max-w-[720px]">
          <SectionLabel className="mb-9">education</SectionLabel>

          <ol className="ml-[3px] border-l border-line">
            {education.map((entry) => (
              <li
                key={`${entry.degree}-${entry.school}`}
                className="relative pb-12 pl-8 last:pb-0"
              >
                <span
                  className="absolute -left-[3.5px] top-[5px] size-[7px] rounded-full bg-accent ring-4 ring-bg"
                  aria-hidden="true"
                />
                <p className="text-[9.5px] uppercase tracking-[0.12em] text-dim">
                  {entry.period} <span aria-hidden="true">·</span>{" "}
                  {entry.cgpa ? (
                    <>
                      CGPA {entry.cgpa} <span aria-hidden="true">·</span>{" "}
                    </>
                  ) : null}
                  {entry.location}
                </p>
                <h2 className="mt-2.5 text-[16px] font-bold leading-snug tracking-[-0.02em] text-fg">
                  {entry.degree}
                </h2>
                <p className="mt-1 text-[12px] text-muted">{entry.school}</p>
                <p className="mt-3 max-w-[580px] text-[12.5px] leading-[1.85] text-fg/65 sm:text-[13px]">
                  {entry.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {entry.coursework.map((course) => (
                    <span
                      key={course}
                      className="rounded-full border border-line bg-panel px-2.5 py-1 text-[9.5px] lowercase text-muted"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </li>
            ))}
          </ol>

          <SectionLabel className="mb-6 mt-12">tech stack</SectionLabel>
          <div className="space-y-4">
            {techStack.map((group) => (
              <div
                key={group.label}
                className="grid grid-cols-[92px_1fr] items-start gap-3"
              >
                <p className="pt-1 text-[9.5px] uppercase tracking-[0.12em] text-dim">
                  {group.label}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-line bg-panel px-2.5 py-1 text-[9.5px] lowercase text-muted"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <aside className="border-t border-line pt-9 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <SectionLabel className="mb-5">currently learning</SectionLabel>
          <ul className="space-y-3">
            {currentlyLearning.map((item, index) => (
              <li
                key={item}
                className="flex items-baseline gap-3 text-[12px] text-fg/70"
              >
                <span className="text-dim">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {item}
              </li>
            ))}
          </ul>

          <SectionLabel className="mb-5 mt-10">certificates</SectionLabel>
          <ul className="space-y-4">
            {certificates.map((certificate) => (
              <li key={certificate.title}>
                <p className="text-[12px] font-semibold leading-snug text-fg">
                  {certificate.title}
                </p>
                <p className="mt-1 text-[10.5px] uppercase tracking-[0.08em] text-muted">
                  {certificate.issuer}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-10 border-t border-line pt-6">
            <p className="text-[10.5px] leading-relaxed text-muted">
              open to internships, research, and interesting projects.
            </p>
            <Link
              href={`mailto:${site.email}`}
              className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-fg transition-colors hover:text-accent"
            >
              say hello
              <ArrowUpRight className="size-3" strokeWidth={2} />
            </Link>
          </div>
        </aside>
      </div>
    </PageShell>
  );
}
