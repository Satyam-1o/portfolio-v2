import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/* ------------------------------------------------------------------ */
/* focus — two calm phone screens                                      */
/* ------------------------------------------------------------------ */

function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="phone-shell w-[152px] shrink-0 rounded-[25px] border border-black/20 bg-[#eee8dc] p-[5px] text-[#1a1712] sm:w-[178px] sm:rounded-[29px] sm:p-1.5">
      <div className="relative flex h-[322px] flex-col overflow-hidden rounded-[20px] bg-[#f7f2e8] sm:h-[372px] sm:rounded-[23px]">
        <div className="mx-auto mt-1.5 h-[3px] w-9 rounded-full bg-black/15" />
        {children}
      </div>
    </div>
  );
}

function StatusBar() {
  return (
    <div className="flex items-center justify-between px-3 pt-1.5 text-[4.5px] font-medium text-black/45">
      <span className="tabular-nums">9:41</span>
      <span className="flex items-center gap-0.5">
        <span className="h-1 w-2 rounded-[1px] border border-black/30" />
        <span className="size-1 rounded-full bg-black/30" />
      </span>
    </div>
  );
}

function TodayPhone() {
  return (
    <PhoneFrame>
      <StatusBar />
      <div className="px-3 pt-2">
        <div className="flex items-center gap-1.5">
          <span className="grid size-4 place-items-center rounded-full bg-[#d9e6c6] text-[4px] font-semibold">
            a
          </span>
          <span className="text-[5px] text-black/50">good evening, satyam</span>
        </div>
        <p className="mt-2 text-[4.5px] uppercase tracking-[0.12em] text-black/35">
          your focus
        </p>
        <p className="mt-0.5 text-[9px] font-medium leading-tight">
          young tree · day 8
        </p>
        <p className="text-[4.5px] text-black/35">tap for your focus.</p>
      </div>

      <div className="mx-3 mt-2 rounded-[6px] border border-black/10 bg-[#f1e9da] p-2">
        <p className="text-[3.8px] uppercase tracking-[0.14em] text-black/30">
          whose quote
        </p>
        <p className="mt-1 font-serif text-[6.5px] italic leading-[1.45] text-black/70">
          The arrows on highs than the body, the mind higher than the senses; the
          self is highest of all.
        </p>
        <p className="mt-0.5 text-[3.5px] text-black/30">nagarjuna</p>
        <div className="mt-1 flex items-center justify-between">
          <span className="rounded-full border border-black/10 px-1.5 py-[1px] text-[3.5px] text-black/40">
            more
          </span>
          <span className="text-[4px] text-black/30">→</span>
        </div>
      </div>

      <div className="mx-3 mt-1.5 rounded-[6px] border border-black/10 bg-white/45 p-1.5">
        <div className="flex items-center justify-between">
          <span className="text-[3.8px] uppercase tracking-[0.12em] text-black/30">
            intention
          </span>
          <span className="rounded-full bg-[#17140e] px-1 py-[1px] text-[3px] text-[#f7f2e8]">
            today
          </span>
        </div>
        <div className="mt-1 flex items-center gap-1">
          <span className="size-1.5 rounded-full border border-black/20" />
          <span className="text-[5px]">show up</span>
          <span className="text-[3.5px] text-black/30">(today)</span>
        </div>
      </div>

      <div className="mt-1.5 flex flex-col items-center">
        <div className="relative grid size-[58px] place-items-center rounded-full border border-black/10 bg-white/25">
          <span className="absolute inset-[5px] rounded-full border border-dashed border-black/15" />
          <span className="text-center">
            <span className="block text-[10px] font-medium leading-none tabular-nums">
              25:00
            </span>
            <span className="mt-0.5 block text-[3.5px] text-black/35">
              focus block
            </span>
          </span>
        </div>
        <div className="mt-1 flex items-center gap-1">
          <span className="rounded-full border border-black/15 px-2 py-[2px] text-[4px] text-black/50">
            reset
          </span>
          <span className="rounded-full bg-[#17140e] px-3 py-[3px] text-[4px] text-[#f7f2e8]">
            start
          </span>
        </div>
      </div>

      <div className="mt-auto flex items-center justify-between border-t border-black/[0.07] px-3 pb-2 pt-1 text-[3.5px] text-black/35">
        <span className="font-semibold text-black/75">today</span>
        <span>breath</span>
        <span>cycles</span>
        <span>om</span>
      </div>
    </PhoneFrame>
  );
}

function LogPhone() {
  const days = ["m", "t", "w", "t", "f", "s", "s"];
  const bars = [38, 52, 30, 60, 46, 66, 54];

  return (
    <PhoneFrame>
      <StatusBar />
      <div className="px-3 pt-2">
        <p className="text-[3.8px] uppercase tracking-[0.14em] text-black/35">
          log
        </p>
        <div className="mt-0.5 flex items-baseline justify-between">
          <p className="text-[9px] font-medium leading-tight">week 1 · day 8</p>
          <span className="text-[3.5px] text-black/30">this week</span>
        </div>
        <p className="mt-0.5 text-[4px] text-black/35">
          you showed up 6 of 7 days.
        </p>
      </div>

      <div className="mx-3 mt-2 rounded-[6px] border border-black/10 bg-white/40 p-2">
        <div className="flex items-center justify-between">
          <p className="text-[3.8px] uppercase tracking-[0.12em] text-black/30">
            weekly review
          </p>
          <span className="text-[3.5px] text-black/30">↗</span>
        </div>
        <div className="mt-1.5 flex items-end justify-between">
          {bars.map((height, index) => (
            <div key={index} className="flex flex-col items-center gap-1">
              <span
                className={cn(
                  "w-[5px] rounded-[1px]",
                  index === 5 ? "bg-[#17140e]" : "bg-[#17140e]/25",
                )}
                style={{ height: `${height * 0.55}px` }}
              />
              <span className="text-[2.8px] text-black/30">{days[index]}</span>
            </div>
          ))}
        </div>
        <div className="mt-1 flex items-center justify-between text-[3.2px] text-black/30">
          <span>focus minutes</span>
          <span>2h 45m</span>
        </div>
      </div>

      <div className="mx-3 mt-1.5 rounded-[6px] border border-black/10 bg-[#f1e9da] p-2">
        <p className="text-[3.8px] uppercase tracking-[0.12em] text-black/30">
          reflections
        </p>
        <p className="mt-1 font-serif text-[6px] italic leading-[1.45] text-black/70">
          the work got quieter. fewer tabs, fewer decisions, one thing at a
          time.
        </p>
        <p className="mt-1 text-[3.2px] text-black/30">8 feb · evening</p>
      </div>

      <div className="mx-3 mt-1.5 space-y-1">
        {[
          ["today's block", "25:00"],
          ["intention", "show up"],
          ["phone", "away"],
        ].map(([label, value]) => (
          <div
            key={label}
            className="flex items-center justify-between border-b border-black/[0.07] pb-1 text-[3.8px] last:border-0"
          >
            <span className="text-black/35">{label}</span>
            <span className="text-black/65">{value}</span>
          </div>
        ))}
      </div>

      <div className="mx-3 mt-2 rounded-[6px] border border-dashed border-black/15 bg-white/25 p-2">
        <div className="flex items-center justify-between">
          <p className="text-[3.8px] uppercase tracking-[0.12em] text-black/30">
            tomorrow
          </p>
          <span className="text-[3.2px] text-black/30">9:00 am</span>
        </div>
        <p className="mt-1 text-[5px] text-black/70">one focus block</p>
        <p className="mt-0.5 font-serif text-[5.5px] italic leading-snug text-black/45">
          leave the phone in the other room.
        </p>
      </div>

      <div className="mt-auto flex items-center justify-between border-t border-black/[0.07] px-3 pb-2 pt-1 text-[3.5px] text-black/35">
        <span>today</span>
        <span>breath</span>
        <span className="font-semibold text-black/75">cycles</span>
        <span>om</span>
      </div>
    </PhoneFrame>
  );
}

export function FocusPreview() {
  return (
    <div className="flex h-full min-h-[380px] w-full items-center justify-center overflow-hidden px-4 py-9">
      <div className="translate-x-5 translate-y-2 -rotate-[7deg] scale-[0.93] sm:translate-x-8">
        <TodayPhone />
      </div>
      <div className="-ml-10 -translate-y-1 rotate-[6deg] sm:-ml-12">
        <LogPhone />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* tempad — light architectural landing page                           */
/* ------------------------------------------------------------------ */

function TempadArt({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 240"
      className={className}
      aria-hidden="true"
      preserveAspectRatio="xMidYMax meet"
    >
      <g stroke="#b9b09f" strokeWidth="0.9" strokeLinejoin="round">
        <polygon points="182,26 222,12 262,28 222,43" fill="#fffdf8" />
        <polygon points="182,26 222,43 222,112 182,96" fill="#f2ece0" />
        <polygon points="222,43 262,28 262,96 222,112" fill="#e9e1d2" />

        <polygon points="120,72 206,44 300,82 214,112" fill="#fffdf8" />
        <polygon points="120,72 214,112 214,210 120,172" fill="#f2ece0" />
        <polygon points="214,112 300,82 300,174 214,210" fill="#e8e0d0" />

        <polygon points="86,124 132,108 178,128 132,145" fill="#fffdf8" />
        <polygon points="86,124 132,145 132,192 86,170" fill="#f4eee3" />
        <polygon points="132,145 178,128 178,174 132,192" fill="#ebe3d4" />

        <polygon points="258,99 292,86 292,146 258,160" fill="#dcebf1" />
        <path
          d="M258 112v34M270 107v36M282 102v37"
          stroke="#b7c9d1"
          strokeWidth="0.6"
        />

        <polygon
          points="134,120 196,99 196,128 134,150"
          fill="none"
          stroke="#cfc7b7"
        />
        <path d="M165 109v-8" />

        <polygon points="146,158 170,149 170,197 146,206" fill="#e98c5c" />
        <path d="M146 158 170 149" stroke="#c9744a" />

        <path
          d="M78 214h16v-8h16v-8h16v-8h16v-8h16"
          fill="none"
          stroke="#b9b09f"
        />
        <path
          d="M78 220h16v-8h16v-8h16v-8h16"
          fill="none"
          stroke="#d3cbbc"
        />
        <path d="M40 224h280" stroke="#d6cebf" />
        <path d="M96 232h190" stroke="#e1dacd" />
        <path
          d="M132 192v22M132 214l-6 6M132 214l6 6"
          stroke="#a9a08f"
        />
      </g>

      <g fill="#c9c1b2">
        <circle cx="238" cy="130" r="1.1" />
        <circle cx="248" cy="126" r="1.1" />
        <circle cx="258" cy="122" r="1.1" />
        <circle cx="238" cy="142" r="1.1" />
        <circle cx="248" cy="138" r="1.1" />
        <circle cx="258" cy="134" r="1.1" />
      </g>
    </svg>
  );
}

export function TempadPreview() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#f7f3ea] text-[#1b1915]">
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage: "radial-gradient(#cfc8b8 0.6px, transparent 0.7px)",
          backgroundSize: "10px 10px",
        }}
      />
      <div className="relative flex h-full flex-col">
        <div className="flex items-center justify-center gap-1 border-b border-[#e2dccd] px-4 py-2.5">
          <span className="grid size-3.5 place-items-center border border-[#d6cdbb] bg-white text-[7px] font-bold">
            T
          </span>
          <span className="text-[9.5px] font-semibold tracking-tight">
            tempad
          </span>
        </div>

        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 z-10 flex w-[48%] flex-col justify-center px-4 sm:px-6">
            <span className="mb-2 flex items-center gap-1.5 text-[4.5px] uppercase tracking-[0.18em] text-[#c26a42]">
              <span className="size-1 bg-[#e88a58]" />
              work in progress
            </span>
            <p className="text-[12px] leading-[1.35] tracking-[-0.02em] sm:text-[14px]">
              A shared notepad
              <br />
              for humans and agents.
            </p>
            <p className="mt-2 text-[5px] text-[#8b8271]">tempad.app</p>
          </div>
          <TempadArt className="absolute bottom-0 right-0 h-[94%] w-[64%]" />
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* astraa — dark utility dashboard on a warm gradient                  */
/* ------------------------------------------------------------------ */

export function AstraaPreview() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[linear-gradient(135deg,#ff6a2a_0%,#ff9a3c_38%,#ffd25e_100%)]">
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,.18) 1px,transparent 1px),linear-gradient(90deg,rgba(0,0,0,.18) 1px,transparent 1px)",
          backgroundSize: "26px 26px",
        }}
      />
      <div className="absolute -left-12 top-4 size-48 rounded-full bg-[#ff4d00]/40 blur-3xl" />
      <div className="absolute inset-0 flex items-center justify-center p-4 sm:p-5">
        <div className="w-[92%] overflow-hidden rounded-[7px] border border-white/15 bg-[#17121f] shadow-[0_24px_60px_-20px_rgba(0,0,0,.75)]">
          <div className="flex items-center gap-1 border-b border-white/10 px-2.5 py-1.5">
            <span className="size-1 rounded-full bg-[#ff6b5e]" />
            <span className="size-1 rounded-full bg-[#ffc44d]" />
            <span className="size-1 rounded-full bg-[#57d17c]" />
            <span className="ml-2 rounded bg-white/10 px-6 py-[2px] text-[4px] text-white/40">
              astraa.app
            </span>
          </div>

          <div className="relative px-4 pb-3.5 pt-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1">
                <span className="size-2 rounded-full bg-[linear-gradient(135deg,#8c5bff,#4d8bff)]" />
                <span className="text-[5.5px] font-semibold text-white">
                  astraa
                </span>
              </div>
              <div className="flex gap-2 text-[3.8px] text-white/40">
                <span>tools</span>
                <span>games</span>
                <span>about</span>
              </div>
            </div>

            <div className="mt-4 text-center">
              <p className="text-[12px] font-semibold leading-[1.25] text-white sm:text-[14px]">
                Stop Searching, Start
                <br />
                Solving{" "}
                <span className="bg-[linear-gradient(90deg,#c084fc,#60a5fa)] bg-clip-text text-transparent">
                  काम
                </span>{" "}
                at your
                <br />
                command
              </p>
              <p className="mx-auto mt-1.5 max-w-[170px] text-[3.8px] leading-relaxed text-white/45">
                your all-in-one utility toolkit — a small collection of everyday
                tools, games and experiments, all in one place.
              </p>
              <span className="mt-1.5 inline-block rounded-full bg-[#7c3aed] px-2.5 py-[3px] text-[3.8px] text-white">
                Explore →
              </span>
            </div>

            <div className="mt-3 grid grid-cols-6 gap-1">
              {Array.from({ length: 12 }).map((_, index) => (
                <span
                  key={index}
                  className="h-2.5 rounded-[2px] bg-white/[0.06] ring-1 ring-white/5"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-2 right-2 flex items-center gap-1 rounded bg-black/40 px-1.5 py-1 text-[3.5px] text-white/70">
        <span className="grid size-2 place-items-center rounded-full bg-white/20 text-[3px]">
          ▶
        </span>
        watch demo
      </div>
    </div>
  );
}