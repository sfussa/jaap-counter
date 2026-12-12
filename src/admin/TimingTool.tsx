import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { CHAUPAI_SAHIB } from "../paath/chaupaiSahib.ts";
import { CHAUPAI_SAHIB_TIMINGS } from "../paath/chaupaiSahibTimings.ts";

/**
 * Admin tool for timing the read-along text (#/admin/timing).
 *
 * Play the recording and press Space as each line starts; the press records
 * the time for the next untimed line. After the last line, one more press
 * marks where the paath ends. Progress is kept in this browser, and the
 * result is a timings file to paste over src/paath/chaupaiSahibTimings.ts.
 * Nothing is written to the database, so no sign-in is needed.
 */

const AUDIO_URL = `${import.meta.env.BASE_URL}audio/chaupai-sahib.m4a`;
const STORAGE_KEY = "paath-timing:chaupai-sahib";
const LINES = CHAUPAI_SAHIB;
const NUDGE = 0.1;

type Marks = { starts: (number | null)[]; end: number | null };

const emptyMarks = (): Marks => ({ starts: LINES.map(() => null), end: null });

function loadMarks(): Marks {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null") as Marks | null;
    if (saved && Array.isArray(saved.starts) && saved.starts.length === LINES.length) return saved;
  } catch {
    // Unreadable save: start over.
  }
  if (CHAUPAI_SAHIB_TIMINGS && CHAUPAI_SAHIB_TIMINGS.starts.length === LINES.length) {
    return { starts: [...CHAUPAI_SAHIB_TIMINGS.starts], end: CHAUPAI_SAHIB_TIMINGS.end };
  }
  return emptyMarks();
}

const round = (t: number) => Math.round(t * 100) / 100;

const formatTime = (t: number | null): string => {
  if (t === null || !Number.isFinite(t)) return "–:––";
  const m = Math.floor(t / 60);
  const s = t - m * 60;
  return `${m}:${s.toFixed(1).padStart(4, "0")}`;
};

function toTimingsFile(marks: Marks): string {
  const starts = marks.starts.map((t) => String(round(t ?? 0)));
  const rows: string[] = [];
  for (let i = 0; i < starts.length; i += 8) rows.push(`    ${starts.slice(i, i + 8).join(", ")},`);
  return `/**
 * When each line of CHAUPAI_SAHIB starts in public/audio/chaupai-sahib.m4a.
 * Made with the timing tool at #/admin/timing: paste its output over this file.
 *
 * \`starts[i]\` is the start, in seconds, of CHAUPAI_SAHIB[i]; \`end\` is when the
 * last line finishes. \`null\` until the recording has been timed.
 */
export const CHAUPAI_SAHIB_TIMINGS: { starts: readonly number[]; end: number } | null = {
  starts: [
${rows.join("\n")}
  ],
  end: ${round(marks.end ?? 0)},
};
`;
}

const BTN =
  "rounded-full border border-amber-200 px-3 py-1.5 text-sm font-medium text-amber-700 transition-colors hover:bg-amber-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 disabled:cursor-not-allowed disabled:opacity-40 dark:border-amber-800/60 dark:text-amber-400 dark:hover:bg-amber-900/30";
const SMALL_BTN =
  "rounded-md px-1.5 py-0.5 text-xs font-medium text-stone-500 hover:bg-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 dark:text-stone-400 dark:hover:bg-stone-800";

export default function TimingTool() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const rowRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [marks, setMarks] = useState<Marks>(loadMarks);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [rate, setRate] = useState(1);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(marks));
  }, [marks]);

  useEffect(() => {
    const previous = document.title;
    document.title = "Paath timing · Jaap Counter";
    return () => {
      document.title = previous;
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) audioRef.current.playbackRate = rate;
  }, [rate]);

  // A cached clip can finish loading before the listeners below are attached.
  useEffect(() => {
    const d = audioRef.current?.duration;
    if (d && Number.isFinite(d)) setDuration(d);
  }, []);

  // Smooth clock while playing.
  useEffect(() => {
    if (!playing) return;
    let frame = 0;
    const tick = () => {
      if (audioRef.current) setTime(audioRef.current.currentTime);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  const nextIndex = marks.starts.findIndex((t) => t === null); // -1: all lines timed
  const allLinesTimed = nextIndex === -1;
  const done = allLinesTimed && marks.end !== null;
  const timedCount = marks.starts.filter((t) => t !== null).length;

  // The line the recording is on, going by the marks so far.
  const activeIndex = useMemo(() => {
    let active = -1;
    marks.starts.forEach((t, i) => {
      if (t !== null && t <= time) active = i;
    });
    if (marks.end !== null && time >= marks.end) return -1;
    return active;
  }, [marks, time]);

  const outOfOrder = useMemo(() => {
    const bad = new Set<number>();
    for (let i = 1; i < marks.starts.length; i++) {
      const prev = marks.starts[i - 1];
      const cur = marks.starts[i];
      if (prev !== null && cur !== null && cur <= prev) bad.add(i);
    }
    return bad;
  }, [marks]);

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) void audio.play();
    else audio.pause();
  }, []);

  const seek = useCallback((t: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = Math.max(0, Math.min(t, audio.duration || t));
    setTime(audio.currentTime);
  }, []);

  const mark = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const t = round(audio.currentTime);
    setMarks((m) => {
      const i = m.starts.findIndex((s) => s === null);
      if (i !== -1) {
        const starts = [...m.starts];
        starts[i] = t;
        return { ...m, starts };
      }
      return m.end === null ? { ...m, end: t } : m;
    });
  }, []);

  const undo = useCallback(() => {
    setMarks((m) => {
      if (m.end !== null) return { ...m, end: null };
      let last = m.starts.length - 1;
      while (last >= 0 && m.starts[last] === null) last--;
      if (last < 0) return m;
      const starts = [...m.starts];
      starts[last] = null;
      return { ...m, starts };
    });
  }, []);

  const nudge = (i: number | "end", delta: number) => {
    setMarks((m) => {
      if (i === "end") return m.end === null ? m : { ...m, end: round(Math.max(0, m.end + delta)) };
      const t = m.starts[i];
      if (t === null) return m;
      const starts = [...m.starts];
      starts[i] = round(Math.max(0, t + delta));
      return { ...m, starts };
    });
  };

  const clearAll = () => {
    if (window.confirm("Clear every time you've marked? This can't be undone.")) setMarks(emptyMarks());
  };

  // Keyboard: Space marks, Backspace undoes, P plays/pauses, ← jumps back 3 s.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "TEXTAREA" || target.tagName === "SELECT")) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.code === "Space") {
        e.preventDefault();
        if (!e.repeat) mark();
      } else if (e.code === "Backspace") {
        e.preventDefault();
        undo();
      } else if (e.code === "KeyP") {
        togglePlay();
      } else if (e.code === "ArrowLeft") {
        e.preventDefault();
        seek((audioRef.current?.currentTime ?? 0) - 3);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mark, undo, togglePlay, seek]);

  // Keep the line waiting to be marked in view.
  useEffect(() => {
    if (nextIndex === -1) return;
    rowRefs.current[nextIndex]?.scrollIntoView({ block: "center", behavior: "smooth" });
  }, [nextIndex]);

  const timingsFile = useMemo(() => toTimingsFile(marks), [marks]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(timingsFile);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.alert("Couldn't copy. Select the text in the box and copy it instead.");
    }
  };

  // Stop the range input from eating Space/Backspace/arrows meant for the tool.
  const keepKeysForTool = (e: ReactKeyboardEvent) => {
    if (["Space", "Backspace", "ArrowLeft"].includes(e.code)) e.preventDefault();
  };

  return (
    <div className="min-h-dvh bg-[#FAF7F2] text-stone-800 dark:bg-stone-950 dark:text-stone-100">
      <div className="mx-auto flex w-full max-w-xl flex-col gap-4 px-4 py-6">
        <header className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-amber-600 dark:text-amber-500">Admin</p>
          <h1 className="text-2xl font-semibold">Paath timing</h1>
          <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
            Press <Kbd>Space</Kbd> as each line starts. <Kbd>Backspace</Kbd> undoes, <Kbd>P</Kbd> plays or pauses,{" "}
            <Kbd>←</Kbd> goes back 3 seconds. Your progress is saved in this browser.
          </p>
        </header>

        {/* Player, kept on screen while the list scrolls */}
        <section className="sticky top-2 z-10 flex flex-col gap-3 rounded-2xl border border-amber-100 bg-white p-4 shadow-sm dark:border-stone-800 dark:bg-stone-900">
          <audio
            ref={audioRef}
            src={AUDIO_URL}
            preload="auto"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={() => setPlaying(false)}
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
            onDurationChange={(e) => setDuration(e.currentTarget.duration)}
            onSeeked={(e) => setTime(e.currentTarget.currentTime)}
            className="hidden"
          />
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? "Pause" : "Play"}
              className="flex size-11 shrink-0 items-center justify-center rounded-full bg-amber-600 text-white hover:bg-amber-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400/50"
            >
              {playing ? "❚❚" : "▶"}
            </button>
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <input
                type="range"
                aria-label="Position"
                min={0}
                max={duration || 0}
                step={0.1}
                value={time}
                onChange={(e) => seek(Number(e.target.value))}
                onKeyDown={keepKeysForTool}
                className="w-full accent-amber-600"
              />
              <div className="flex justify-between text-xs tabular-nums text-stone-500 dark:text-stone-400">
                <span>{formatTime(time)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>
            <select
              aria-label="Speed"
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="rounded-md border border-stone-200 bg-transparent px-1.5 py-1 text-sm dark:border-stone-700"
            >
              <option value={0.75}>0.75×</option>
              <option value={1}>1×</option>
              <option value={1.25}>1.25×</option>
            </select>
          </div>

          <button
            type="button"
            onClick={mark}
            disabled={done}
            className="rounded-xl bg-amber-600 px-4 py-3 text-left text-white transition-colors hover:bg-amber-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400/50 disabled:bg-stone-300 dark:disabled:bg-stone-700"
          >
            <span className="block text-xs font-semibold uppercase tracking-widest text-amber-100">
              {done ? "All marked" : allLinesTimed ? "Mark the end of the paath" : `Mark line ${nextIndex + 1} of ${LINES.length}`}
            </span>
            <span className="mt-0.5 block truncate font-gurmukhi text-lg">
              {done ? "Copy the timings file below" : allLinesTimed ? "Press when the last line finishes" : LINES[nextIndex].gurmukhi}
            </span>
          </button>

          <div className="flex flex-wrap items-center gap-2 text-sm">
            <button type="button" onClick={undo} disabled={timedCount === 0} className={BTN}>
              Undo last
            </button>
            <button type="button" onClick={() => seek(time - 3)} className={BTN}>
              Back 3 s
            </button>
            <span className="ml-auto tabular-nums text-stone-500 dark:text-stone-400">
              {timedCount}/{LINES.length} lines
            </span>
          </div>
        </section>

        {outOfOrder.size > 0 && (
          <p role="alert" className="rounded-xl bg-red-50 px-4 py-2 text-sm text-red-700 dark:bg-red-950/40 dark:text-red-400">
            Line {[...outOfOrder].map((i) => i + 1).join(", ")} starts before the line above it. Nudge it, or undo
            back to it and mark again.
          </p>
        )}

        <ol className="flex flex-col gap-1">
          {LINES.map((line, i) => {
            const t = marks.starts[i];
            const isActive = i === activeIndex;
            const isNext = i === nextIndex;
            return (
              <li
                key={i}
                ref={(el) => {
                  rowRefs.current[i] = el;
                }}
                aria-current={isActive ? "true" : undefined}
                className={[
                  "flex items-center gap-3 rounded-xl px-3 py-2",
                  isActive ? "bg-amber-100 dark:bg-amber-900/40" : "",
                  isNext ? "ring-2 ring-amber-400" : "",
                ].join(" ")}
              >
                <span className="w-7 shrink-0 text-right text-xs tabular-nums text-stone-400">{i + 1}</span>
                <div className="min-w-0 flex-1">
                  <p className="font-gurmukhi text-base leading-snug">{line.gurmukhi}</p>
                  <p className="truncate text-xs text-stone-500 dark:text-stone-400">{line.transliteration}</p>
                </div>
                <TimeCell
                  time={t}
                  warn={outOfOrder.has(i)}
                  onSeek={() => t !== null && seek(t)}
                  onEarlier={() => nudge(i, -NUDGE)}
                  onLater={() => nudge(i, NUDGE)}
                />
              </li>
            );
          })}
          <li className={["flex items-center gap-3 rounded-xl px-3 py-2", allLinesTimed && marks.end === null ? "ring-2 ring-amber-400" : ""].join(" ")}>
            <span className="w-7 shrink-0" />
            <p className="min-w-0 flex-1 text-sm font-medium text-stone-500 dark:text-stone-400">End of paath</p>
            <TimeCell
              time={marks.end}
              warn={false}
              onSeek={() => marks.end !== null && seek(marks.end)}
              onEarlier={() => nudge("end", -NUDGE)}
              onLater={() => nudge("end", NUDGE)}
            />
          </li>
        </ol>

        <section className="flex flex-col gap-3 rounded-2xl border border-amber-100 bg-white p-4 shadow-sm dark:border-stone-800 dark:bg-stone-900">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-stone-500 dark:text-stone-400">Timings file</h2>
            <button type="button" onClick={copy} disabled={!done} className={BTN}>
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <p className="text-sm text-stone-500 dark:text-stone-400">
            {done
              ? "Paste this over src/paath/chaupaiSahibTimings.ts."
              : "Mark every line and the end of the paath to finish the file."}
          </p>
          <textarea
            readOnly
            value={timingsFile}
            rows={8}
            aria-label="Timings file"
            className="w-full rounded-lg border border-stone-200 bg-stone-50 p-2 font-mono text-xs dark:border-stone-700 dark:bg-stone-950"
          />
          <button type="button" onClick={clearAll} className="self-start text-sm font-medium text-red-700 hover:underline dark:text-red-400">
            Clear all marks
          </button>
        </section>

        <p className="text-center text-xs text-stone-400 dark:text-stone-500">
          <a href="#/admin" className="hover:underline">
            ← Back to the admin dashboard
          </a>
        </p>
      </div>
    </div>
  );
}

type TimeCellProps = { time: number | null; warn: boolean; onSeek: () => void; onEarlier: () => void; onLater: () => void };

function TimeCell({ time, warn, onSeek, onEarlier, onLater }: TimeCellProps) {
  if (time === null) return <span className="w-28 shrink-0 text-right text-xs tabular-nums text-stone-400">–:––</span>;
  return (
    <span className="flex w-28 shrink-0 items-center justify-end gap-0.5">
      <button type="button" onClick={onEarlier} aria-label="0.1 seconds earlier" className={SMALL_BTN}>
        −
      </button>
      <button
        type="button"
        onClick={onSeek}
        title="Play from here"
        className={`rounded-md px-1 py-0.5 text-xs font-medium tabular-nums hover:bg-amber-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 dark:hover:bg-amber-900/30 ${
          warn ? "text-red-700 dark:text-red-400" : "text-amber-700 dark:text-amber-400"
        }`}
      >
        {formatTime(time)}
      </button>
      <button type="button" onClick={onLater} aria-label="0.1 seconds later" className={SMALL_BTN}>
        +
      </button>
    </span>
  );
}

function Kbd({ children }: { children: string }) {
  return (
    <kbd className="rounded border border-stone-300 bg-white px-1 py-px font-mono text-xs text-stone-700 dark:border-stone-600 dark:bg-stone-800 dark:text-stone-300">
      {children}
    </kbd>
  );
}
