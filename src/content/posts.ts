export type PostBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "code"; code: string }
  | { type: "list"; items: string[] }
  | { type: "note"; text: string };

export type Post = {
  slug: string;
  title: string;
  summary: string;
  date: string;
  readingTime: string;
  blocks: PostBlock[];
};

export const posts: Post[] = [
  {
    slug: "share-audio-two-bluetooth-headphones-pipewire",
    title: "share audio across multiple bluetooth headphones on linux",
    summary:
      "how to send the same audio to two or more bluetooth earbuds on linux with pipewire — one temporary command, no extra apps.",
    date: "2026-12-13",
    readingTime: "4 min read",
    blocks: [
      {
        type: "p",
        text: "watching a movie with someone usually ends with one pair of earbuds shared between two people, which is exactly as comfortable as it sounds. on linux, if you're running pipewire, you can send the same audio to both pairs at once — no extra apps, no permanent config.",
      },
      {
        type: "p",
        text: "there are proper ways to do this with loopback devices and wireplumber rules, but for a movie night you don't need any of that. pipewire ships a pulseaudio compatibility layer, `pipewire-pulse`, that still understands `module-combine-sink`. we'll use it to merge two bluetooth sinks into one temporary virtual output.",
      },
      { type: "h2", text: "connect both pairs" },
      {
        type: "p",
        text: "pair and connect both earbuds first — with `bluetoothctl`, `bluetui`, `blueman`, whatever you normally use. both need to show up as connected, because the next command only lists active sinks.",
      },
      { type: "h2", text: "find the sink names" },
      { type: "p", text: "list every sink pipewire knows about:" },
      { type: "code", code: "pactl list short sinks" },
      {
        type: "p",
        text: "look for two lines starting with `bluez_output.` — for example `bluez_output.AA_BB_CC_11_22_33.1`. copy the names exactly, trailing `.1` included. it's part of the sink name.",
      },
      { type: "h2", text: "create the combined sink" },
      {
        type: "p",
        text: "load `module-combine-sink` with both names, comma-separated and with no spaces:",
      },
      {
        type: "code",
        code: 'pactl load-module module-combine-sink \\\n  sink_name=movie_share \\\n  sink_properties=device.description="Movie_Share" \\\n  sinks=bluez_output.FIRST_ID,bluez_output.SECOND_ID',
      },
      {
        type: "p",
        text: "swap the two IDs for the names you just copied. the command returns a module id such as `535`; you can ignore it, because the module can be unloaded by name later.",
      },
      {
        type: "p",
        text: "two is just the easy case. the same command accepts any number of sinks — keep appending names to the comma-separated list and every pair plays the same audio. in theory you can add as many earphones as you want; in practice bluetooth bandwidth and slightly different latencies make two or three the comfortable limit.",
      },
      { type: "h2", text: "switch your output" },
      { type: "code", code: "pactl set-default-sink movie_share" },
      {
        type: "p",
        text: "if a video player was already open, restart it so it picks up the new default. or move its stream to `Movie_Share` in `pavucontrol` or `wiremix`.",
      },
      { type: "h2", text: "when you're done" },
      { type: "code", code: "pactl unload-module module-combine-sink" },
      {
        type: "p",
        text: "the virtual sink disappears and your default output goes back to normal. a reboot clears it too, which is the whole point — this is a movie-night trick, not a system change.",
      },
      {
        type: "note",
        text: "each bluetooth pair adds its own codec and latency. most of the time it's fine for a movie, but if one pair lags behind the others, they won't stay perfectly in sync.",
      },
    ],
  },
];

export function formatPostDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`)
    .toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    })
    .toLowerCase();
}
