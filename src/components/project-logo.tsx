import type { LogoName } from "@/content/site";
import { cn } from "@/lib/cn";
import { AsteriskMark } from "./icons";

type Size = "sm" | "md" | "lg";

const tile = {
  sm: "size-6 rounded-[5px]",
  md: "size-[26px] rounded-[6px]",
  lg: "size-9 rounded-[8px]",
} as const;

const otherTiles: Record<
  string,
  { char: string; bg: string; fg: string; className?: string }
> = {
  boombox: { char: "b", bg: "bg-[#f3f0e6]", fg: "text-[#7c3aed]" },
  haikei: { char: "h", bg: "bg-[#0c0f11]", fg: "text-[#ff3b30]" },
  eduquest: { char: "e", bg: "bg-[#f7e9a0]", fg: "text-[#111111]" },
  pomodoro: { char: "p", bg: "bg-[#1a1b26]", fg: "text-[#f7768e]" },
  panepdf: { char: "p", bg: "bg-[#0c1016]", fg: "text-[#5eead4]" },
  clawdium: { char: "c", bg: "bg-[#f0e6d2]", fg: "text-[#4a3320]" },
  lineagegate: { char: "l", bg: "bg-[#151515]", fg: "text-white" },
  mednotes: { char: "m", bg: "bg-[#1f76d2]", fg: "text-white" },
};

export function ProjectLogo({
  logo,
  size = "md",
}: {
  logo: LogoName;
  size?: Size;
}) {
  const base = cn("relative grid shrink-0 place-items-center", tile[size]);

  switch (logo) {
    case "focus":
      return (
        <span className={cn(base, "bg-[#f2f1ec] text-[#101010]")}>
          <span className="grid size-[72%] place-items-center rounded-[3px] border border-dashed border-black/35">
            <AsteriskMark className="size-[72%]" />
          </span>
        </span>
      );

    case "tempad":
      return (
        <span
          className={cn(
            base,
            "border border-white/10 bg-[#191919] text-white",
          )}
        >
          <span
            className={cn(
              "font-bold leading-none",
              size === "lg" ? "text-[18px]" : "text-[13px]",
            )}
          >
            T
          </span>
          <span className="absolute left-[18%] top-[18%] size-[3px] rounded-[0.5px] bg-[#ff7a3d]" />
        </span>
      );

    case "astraa":
      return (
        <span className={cn(base, "overflow-hidden rounded-full bg-[#0b1530]")}>
          <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_25%,#8ec9ff_0%,#3b7be0_32%,#173a9c_68%,#071235_100%)]" />
          <span className="absolute left-[17%] top-[20%] h-[20%] w-[46%] rounded-full bg-white/80 blur-[1px]" />
          <span className="absolute bottom-[18%] right-[20%] size-[12%] rounded-full bg-white/30" />
        </span>
      );

    case "pulmonet":
      return (
        <span className={cn(base, "bg-[#1f6fd0] text-white")}>
          <span className="size-[46%] rounded-full border-[2.5px] border-white" />
        </span>
      );

    case "karavali":
      return (
        <span className={cn(base, "bg-[#10231c]")}>
          <svg
            viewBox="0 0 24 24"
            className="size-[78%]"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="karavali-leaf" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#bfe867" />
                <stop offset="52%" stopColor="#35b58c" />
                <stop offset="100%" stopColor="#e4d05a" />
              </linearGradient>
            </defs>
            <path
              d="M3.6 20.4C3.6 10.4 10.4 3.6 20.4 3.6c0 10-6.8 16.8-16.8 16.8Z"
              fill="url(#karavali-leaf)"
            />
            <path
              d="M4.6 19.4 15.8 8.2M8.5 15.5h5.2M12.2 11.8V6.9"
              stroke="#0b1a14"
              strokeWidth="0.9"
              strokeLinecap="round"
              opacity="0.55"
            />
          </svg>
        </span>
      );

    default: {
      const style = otherTiles[logo];
      return (
        <span className={cn(base, style.bg, style.fg)}>
          <span
            className={cn(
              "font-bold lowercase leading-none",
              size === "sm" ? "text-[11px]" : "text-[13px]",
              logo === "lineagegate" && "font-serif",
            )}
          >
            {style.char}
          </span>
        </span>
      );
    }
  }
}

export function StatusDot({
  label,
  tone = "active",
  className,
}: {
  label: string;
  tone?: "active" | "idle";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center gap-2 text-[10.5px] lowercase text-muted",
        className,
      )}
    >
      <span
        className={cn(
          "size-[5px] rounded-full",
          tone === "active" ? "bg-accent" : "bg-dim/80",
        )}
      />
      {label}
    </span>
  );
}