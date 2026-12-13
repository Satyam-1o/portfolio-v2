"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { RefreshCw } from "lucide-react";
import { site } from "@/content/site";
import { formatPostDate, posts } from "@/content/posts";
import { cn } from "@/lib/cn";

const levelClasses = [
  "bg-[#142b33]",
  "bg-[#18495a]",
  "bg-[#1c6b83]",
  "bg-[#2895b5]",
  "bg-[#48c6ea]",
];

const COLUMNS = 22;
const ROWS = 7;
const DAYS = COLUMNS * ROWS;

type Contribution = {
  date: string;
  count: number;
  level: number;
};

type GithubEvent = {
  id: string;
  type: string;
  created_at: string;
  repo?: { name?: string };
  payload?: { ref?: string; action?: string };
};

function pseudoRandom(index: number, seed: number) {
  const value = Math.sin(index * 127.1 + seed * 311.7) * 43758.5453;
  return value - Math.floor(value);
}

function fallbackLevels(seed: number) {
  return Array.from({ length: DAYS }, (_, index) => {
    const value = pseudoRandom(index, seed);
    if (value < 0.27) return 0;
    if (value < 0.56) return 1;
    if (value < 0.79) return 2;
    if (value < 0.93) return 3;
    return 4;
  });
}

function relativeTime(iso: string) {
  const diff = Math.max(0, Date.now() - new Date(iso).getTime());
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days === 1) return "yesterday";
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  return `${months}mo ago`;
}

function describeEvent(event: GithubEvent) {
  const repo =
    event.repo?.name?.split("/")[1] ?? event.repo?.name ?? "github";
  const branch = event.payload?.ref?.replace("refs/heads/", "");

  switch (event.type) {
    case "PushEvent":
      return {
        action: "pushed to",
        target: branch ? `${repo} · ${branch}` : repo,
      };
    case "WatchEvent":
      return { action: "starred", target: repo };
    case "CreateEvent":
      return { action: "created", target: repo };
    case "ForkEvent":
      return { action: "forked", target: repo };
    case "PullRequestEvent":
      return {
        action: `${event.payload?.action ?? "opened"} pr in`,
        target: repo,
      };
    case "IssuesEvent":
      return {
        action: `${event.payload?.action ?? "opened"} issue in`,
        target: repo,
      };
    default:
      return { action: "active in", target: repo };
  }
}

export function Activity() {
  const [levels, setLevels] = useState<number[]>(() => fallbackLevels(4));
  const [total, setTotal] = useState<number | null>(null);
  const [events, setEvents] = useState<GithubEvent[]>([]);
  const [spinning, setSpinning] = useState(false);

  const load = useCallback(async () => {
    const [contributionsResult, eventsResult] = await Promise.allSettled([
      fetch(
        `https://github-contributions-api.jogruber.de/v4/${site.github.username}?y=last`,
        { cache: "no-store" },
      ),
      fetch(
        `https://api.github.com/users/${site.github.username}/events/public?per_page=10`,
        {
          cache: "no-store",
          headers: { Accept: "application/vnd.github+json" },
        },
      ),
    ]);

    if (contributionsResult.status === "fulfilled") {
      const response = contributionsResult.value;
      if (response.ok) {
        const data: {
          total?: { lastYear?: number };
          contributions?: Contribution[];
        } = await response.json();

        const recent = data.contributions?.slice(-DAYS) ?? [];
        if (recent.length === DAYS) {
          setLevels(recent.map((day) => Math.min(4, Math.max(0, day.level))));
        }

        if (typeof data.total?.lastYear === "number") {
          setTotal(data.total.lastYear);
        }
      }
    }

    if (eventsResult.status === "fulfilled") {
      const response = eventsResult.value;
      if (response.ok) {
        const data: GithubEvent[] = await response.json();
        if (Array.isArray(data)) {
          const latest = [...data].sort(
            (a, b) =>
              new Date(b.created_at).getTime() -
              new Date(a.created_at).getTime(),
          );
          setEvents(latest.slice(0, 3));
        }
      }
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  function refresh() {
    setSpinning(true);
    window.setTimeout(() => setSpinning(false), 600);
    void load();
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h2 className="text-[10.5px] uppercase tracking-[0.16em] text-muted">
          Github activity
        </h2>
        <button
          type="button"
          onClick={refresh}
          aria-label="Refresh activity graph"
          className="text-dim transition-colors hover:text-fg"
        >
          <RefreshCw
            className={cn("size-3", spinning && "animate-spin")}
            strokeWidth={2}
          />
        </button>
      </div>

      <div
        className="mt-6 grid w-full max-w-[348px] grid-flow-col grid-rows-7 gap-[3px]"
        aria-hidden="true"
      >
        {levels.map((level, index) => (
          <span
            key={index}
            className={cn(
              "aspect-square rounded-[2px]",
              levelClasses[level],
              index === 101 && "ring-1 ring-[#7fe4ff]/70",
            )}
          />
        ))}
      </div>

      <p className="mt-3 text-[11px] text-muted">
        <a
          href={site.github.url}
          target="_blank"
          rel="noreferrer"
          className="transition-colors hover:text-fg"
        >
          {total === null
            ? `${site.github.commits} ↗`
            : `${total} contributions in the last year ↗`}
        </a>
      </p>

      {events.length ? (
        <>
          <div className="my-7 h-px bg-line" />

          <h2 className="text-[10.5px] uppercase tracking-[0.16em] text-muted">
            Recent activity
          </h2>
          <ul className="mt-4 space-y-4">
            {events.map((event) => {
              const { action, target } = describeEvent(event);
              return (
                <li key={event.id}>
                  <p className="text-[11.5px] leading-snug text-muted">
                    {action} <span className="text-fg">{target}</span>
                  </p>
                  <p className="mt-1 text-[10.5px] leading-snug text-dim">
                    {relativeTime(event.created_at)}
                  </p>
                </li>
              );
            })}
          </ul>
        </>
      ) : null}

      <div className="my-8 h-px bg-line" />

      <h2 className="text-[10.5px] uppercase tracking-[0.16em] text-muted">
        writing
      </h2>
      {posts[0] ? (
        <Link
          href={`/writings/${posts[0].slug}`}
          className="group mt-4 block"
        >
          <p className="text-[13px] font-medium leading-relaxed text-fg/85 transition-colors group-hover:text-accent">
            {posts[0].title}
          </p>
          <p className="mt-1.5 text-[10.5px] uppercase tracking-[0.12em] text-dim">
            {formatPostDate(posts[0].date)} · {posts[0].readingTime}
          </p>
        </Link>
      ) : null}
      <Link
        href="/writings"
        className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-fg transition-colors hover:text-accent"
      >
        all writing ↗
      </Link>
    </div>
  );
}
