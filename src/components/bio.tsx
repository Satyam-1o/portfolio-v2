import Link from "next/link";
import { site } from "@/content/site";

const linkClass =
  "text-fg underline-offset-4 transition-colors hover:text-accent hover:underline hover:decoration-accent/40";

const paragraphClass =
  "text-[13.5px] leading-[1.8] text-fg/70 sm:text-[14px]";

export function Bio() {
  return (
    <section aria-labelledby="bio-label">
      <div className="border-b border-line pb-2.5">
        <span id="bio-label" className="text-[12.5px] text-muted">
          Bio
        </span>
      </div>

      <div className={`mt-5 space-y-4 ${paragraphClass}`}>
        <p>
          hi, i&apos;m <strong className="font-semibold text-fg">satyam</strong>{" "}
          — a computer science student who likes clean interfaces and systems
          that just work. i build things end to end and learn by shipping.{" "}
          <Link href="/builds" className={linkClass}>
            read my stuff
          </Link>
          .
        </p>

        <p>
          i spend most of my time on{" "}
          <strong className="font-semibold text-fg">side projects</strong>, aiml,
          and devops. the internet knows me as{" "}
          <a
            href="https://x.com/satyam_o_"
            target="_blank"
            rel="noreferrer"
            className={linkClass}
          >
            @satyam_o_
          </a>{" "}
          on X — reach out on my socials or{" "}
          <a href={`mailto:${site.email}`} className={linkClass}>
            email
          </a>
          .
        </p>

        <p>
          right now i&apos;m building{" "}
          <strong className="font-semibold text-fg">boombox</strong>, a private
          listening room for friends, and tinkering with small tools. i care
          about the details that make software feel calm and fast. outside of
          code, i&apos;m usually watching movies, reading, or down a rabbit hole.
        </p>
      </div>
    </section>
  );
}
