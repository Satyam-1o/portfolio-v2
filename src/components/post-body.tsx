import type { ReactNode } from "react";
import type { PostBlock } from "@/content/posts";

const inlinePattern = /`([^`]+)`|\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)]+)\)/g;

function RichText({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  const pattern = new RegExp(inlinePattern.source, "g");
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    if (match[1] !== undefined) {
      nodes.push(
        <code
          key={match.index}
          className="rounded-[3px] bg-panel-2 px-1.5 py-0.5 text-[0.9em] text-accent-soft"
        >
          {match[1]}
        </code>,
      );
    } else if (match[2] !== undefined) {
      nodes.push(
        <strong key={match.index} className="font-semibold text-fg">
          {match[2]}
        </strong>,
      );
    } else if (match[3] !== undefined && match[4] !== undefined) {
      const external = match[4].startsWith("http");
      nodes.push(
        <a
          key={match.index}
          href={match[4]}
          target={external ? "_blank" : undefined}
          rel={external ? "noreferrer" : undefined}
          className="text-fg underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent/40"
        >
          {match[3]}
        </a>,
      );
    }

    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return <>{nodes}</>;
}

const paragraphClass = "text-[13.5px] leading-[1.95] text-fg/70 sm:text-[14px]";

export function PostBody({ blocks }: { blocks: PostBlock[] }) {
  return (
    <div className="space-y-5">
      {blocks.map((block, index) => {
        switch (block.type) {
          case "h2":
            return (
              <h2
                key={index}
                className="pt-4 text-[16px] font-bold tracking-[-0.01em] text-fg sm:text-[17px]"
              >
                <RichText text={block.text} />
              </h2>
            );

          case "code":
            return (
              <pre
                key={index}
                className="overflow-x-auto rounded-[6px] border border-line bg-panel p-4 text-[11.5px] leading-[1.8] text-fg/85 sm:text-[12px]"
              >
                <code>{block.code}</code>
              </pre>
            );

          case "list":
            return (
              <ul
                key={index}
                className={`space-y-2.5 pl-5 marker:text-dim ${paragraphClass}`}
              >
                {block.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="list-disc pl-0.5">
                    <RichText text={item} />
                  </li>
                ))}
              </ul>
            );

          case "note":
            return (
              <p
                key={index}
                className="border-l-2 border-accent/50 bg-panel px-4 py-3.5 text-[12.5px] leading-[1.85] text-fg/60"
              >
                <RichText text={block.text} />
              </p>
            );

          default:
            return (
              <p key={index} className={paragraphClass}>
                <RichText text={block.text} />
              </p>
            );
        }
      })}
    </div>
  );
}
