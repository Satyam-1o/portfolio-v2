import { Mail } from "lucide-react";
import { socials } from "@/content/site";
import { cn } from "@/lib/cn";
import { GithubIcon, LinkedinIcon, XIcon } from "./icons";

function SocialGlyph({ icon }: { icon: (typeof socials)[number]["icon"] }) {
  switch (icon) {
    case "x":
      return <XIcon className="size-[13px]" />;
    case "github":
      return <GithubIcon className="size-[15px]" />;
    case "mail":
      return <Mail className="size-[15px]" strokeWidth={1.8} />;
    case "linkedin":
      return <LinkedinIcon className="size-[14px]" />;
  }
}

export function SocialLinks({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-4 text-muted", className)}>
      {socials.map((social) => (
        <a
          key={social.label}
          href={social.href}
          target={social.href.startsWith("http") ? "_blank" : undefined}
          rel={social.href.startsWith("http") ? "noreferrer" : undefined}
          aria-label={social.label}
          className="transition-colors hover:text-fg"
        >
          <SocialGlyph icon={social.icon} />
        </a>
      ))}
    </div>
  );
}
