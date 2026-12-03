import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { PageShell, SectionLabel } from "@/components/page-shell";
import { ProjectLogo, StatusDot } from "@/components/project-logo";
import { GithubIcon } from "@/components/icons";
import {
  featuredProject,
  // Hidden on the builds page for now, but kept here for later.
  // freelanceProjects,
  otherProjects,
  projects,
  type Project,
  type ProjectLink,
} from "@/content/site";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "building",
};

function ProjectLinks({
  links,
  className,
}: {
  links: ProjectLink[];
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-x-5 gap-y-2",
        className,
      )}
    >
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target={link.href.startsWith("http") ? "_blank" : undefined}
          rel={link.href.startsWith("http") ? "noreferrer" : undefined}
          className="group inline-flex items-center gap-1.5 text-[12px] font-semibold lowercase text-fg transition-colors hover:text-accent"
        >
          {link.label}
          <ArrowUpRight
            className="size-3 text-dim transition-colors group-hover:text-accent"
            strokeWidth={2}
          />
        </a>
      ))}
    </div>
  );
}

function ProjectImage({
  project,
  priority = false,
  sizes,
}: {
  project: Project;
  priority?: boolean;
  sizes: string;
}) {
  if (!project.image) return null;

  return (
    <Image
      src={project.image}
      alt={project.imageAlt ?? project.name}
      fill
      priority={priority}
      sizes={sizes}
      className="object-cover object-left-top"
    />
  );
}

function FeaturedCard({ project }: { project: Project }) {
  return (
    <article className="overflow-hidden rounded-[10px] border border-line bg-panel">
      <div className="grid lg:min-h-[470px] lg:grid-cols-[1.23fr_1fr]">
        <div className="flex flex-col p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3">
              <ProjectLogo logo={project.logo} size="lg" />
              <h3 className="truncate text-[26px] font-bold tracking-[-0.03em] text-fg">
                {project.name}
              </h3>
            </div>
            <StatusDot
              label={project.status}
              tone={project.statusTone}
              className="pt-1.5"
            />
          </div>

          <p className="mt-7 text-[14px] leading-snug text-fg">
            {project.tagline}
          </p>

          <p className="mt-12 text-[13px] leading-[1.9] text-fg/65 sm:text-[13.5px]">
            {project.description}
          </p>

          {project.milestones ? (
            <ul className="mt-8 space-y-2.5">
              {project.milestones.map((milestone, index) => (
                <li
                  key={milestone}
                  className="flex items-baseline gap-4 text-[11.5px] text-fg/70 sm:text-[12px]"
                >
                  <span className="text-dim">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {milestone}
                </li>
              ))}
            </ul>
          ) : null}

          <div className="mt-auto flex items-center justify-between gap-4 pt-10">
            <span className="text-[11.5px] text-muted">{project.meta}</span>
            <ProjectLinks links={project.links} />
          </div>
        </div>

        <div className="relative min-h-[320px] overflow-hidden border-t border-line bg-[#0b0b0b] sm:min-h-[380px] lg:min-h-0 lg:border-l lg:border-t-0">
          <ProjectImage
            project={project}
            priority
            sizes="(min-width: 1024px) 45vw, 100vw"
          />
        </div>
      </div>
    </article>
  );
}

function BuildCard({ project }: { project: Project }) {
  return (
    <article className="flex flex-col rounded-[10px] border border-line bg-panel p-5 transition-colors hover:border-line-strong sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-2.5">
          <ProjectLogo logo={project.logo} size="md" />
          <h3 className="truncate text-[20px] font-bold tracking-[-0.02em] text-fg">
            {project.name}
          </h3>
        </div>
        <StatusDot
          label={project.status}
          tone={project.statusTone}
          className="pt-1"
        />
      </div>

      <p className="mt-6 min-h-[48px] text-[13px] leading-snug text-fg/85">
        {project.tagline}
      </p>

      <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-[5px] border border-line bg-panel-2">
        <ProjectImage
          project={project}
          sizes="(min-width: 768px) 40vw, 100vw"
        />
      </div>

      <div className="mt-auto pt-6">
        <p className="text-[10.5px] lowercase text-dim">
          {project.tech?.join(" · ")}
        </p>
        <ProjectLinks links={project.links} className="mt-3.5" />
      </div>
    </article>
  );
}

export default function BuildsPage() {
  return (
    <PageShell title="building" subtitle="meaningful things">
      <section aria-labelledby="featured">
        <SectionLabel className="mb-5" >
          <span id="featured">featured</span>
        </SectionLabel>
        <FeaturedCard project={featuredProject} />
      </section>

      <section
        aria-label="More projects"
        className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2"
      >
        {projects.map((project) => (
          <BuildCard key={project.name} project={project} />
        ))}
      </section>

      {/* Hidden for now, but kept here for later.
      <section className="mt-12" aria-labelledby="freelance">
        <SectionLabel className="mb-5">
          <span id="freelance">freelance</span>
        </SectionLabel>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {freelanceProjects.map((project) => (
            <article
              key={project.name}
              className="rounded-[10px] border border-line bg-panel p-5 transition-colors hover:border-line-strong sm:p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex min-w-0 items-center gap-2.5">
                  <ProjectLogo logo={project.logo} size="md" />
                  <h3 className="truncate text-[17px] font-bold tracking-[-0.02em] text-fg sm:text-[18px]">
                    {project.name}
                  </h3>
                </div>
                <ProjectLinks links={project.links} />
              </div>
              <p className="mt-4 max-w-[400px] text-[12.5px] leading-[1.75] text-fg/60 sm:text-[13px]">
                {project.tagline}
              </p>
            </article>
          ))}
        </div>
      </section>
      */}

      <section className="mt-12" aria-labelledby="other-projects">
        <SectionLabel className="mb-5">
          <span id="other-projects">other projects</span>
        </SectionLabel>
        <ul className="space-y-[18px]">
          {otherProjects.map((project) => (
            <li
              key={project.name}
              className="flex items-center gap-3 text-[12px] sm:text-[12.5px]"
            >
              <ProjectLogo logo={project.logo} size="sm" />
              <p className="min-w-0 flex-1 leading-relaxed">
                <span className="font-semibold text-fg">{project.name}</span>{" "}
                <span className="text-muted">{project.description}</span>
              </p>
              <div className="flex shrink-0 items-center gap-3 text-dim">
                {project.href ? (
                  <a
                    href={project.href}
                    aria-label={`${project.name} website`}
                    className="transition-colors hover:text-fg"
                  >
                    <ExternalLink className="size-3.5" strokeWidth={1.8} />
                  </a>
                ) : null}
                {project.github ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.name} on GitHub`}
                    className="transition-colors hover:text-fg"
                  >
                    <GithubIcon className="size-3.5" />
                  </a>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </PageShell>
  );
}
