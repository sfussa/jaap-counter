import { memo, useCallback, useEffect, useRef, useState, type KeyboardEvent, type RefObject } from "react";
import { createPortal } from "react-dom";
import { CHAUPAI_SAHIB, type PaathLine } from "../paath/chaupaiSahib.ts";
import { CHAUPAI_SAHIB_TIMINGS } from "../paath/chaupaiSahibTimings.ts";
import { activeLineAt, type ReaderSettings, type TextSize } from "../paath/readAlong.ts";

/**
 * Read-along text for the default recording (Chaupai Sahib).
 *
 * - <NowReciting>: the line being recited, with the lines either side, shown
 *   inside the audio player.
 * - <FullPaath>: the whole paath in a full-screen view that follows the audio
 *   until the reader scrolls it themselves.
 *
 * The current line comes from the player's clock and the start times in
 * chaupaiSahibTimings.ts. Lines can't be tapped to jump the audio: skipping
 * ahead would let a pass count as a loop without being listened to.
 */

const LINES = CHAUPAI_SAHIB;
const TIMINGS = CHAUPAI_SAHIB_TIMINGS;

const GURMUKHI_SIZE: Record<TextSize, string> = { md: "text-xl", lg: "text-2xl", xl: "text-3xl" };
const SUB_SIZE: Record<TextSize, string> = { md: "text-sm", lg: "text-base", xl: "text-lg" };

/* --- now reciting (inside the player) ----------------------------- */

type NowRecitingProps = { time: number; settings: ReaderSettings };

/** The current line large, with the previous and next lines faint either side. */
export function NowReciting({ time, settings }: NowRecitingProps) {
  const active = activeLineAt(time);
  // Before the first line (or after the end) show the first line as what's coming.
  const shown = active === -1 ? (time > 0 && TIMINGS && time >= TIMINGS.end ? LINES.length - 1 : 0) : active;
  const line = LINES[shown];
  const prev = LINES[shown - 1];
  const next = LINES[shown + 1];

  return (
    <div role="group" aria-label="Now reciting" className="flex flex-col gap-1.5">
      <p aria-hidden="true" className="min-h-6 truncate font-gurmukhi text-sm text-stone-400 dark:text-stone-500">
        {prev?.gurmukhi ?? ""}
      </p>
      <div
        className={[
          "flex min-h-24 flex-col justify-center rounded-2xl px-4 py-3 transition-colors",
          active === -1 ? "bg-stone-100/70 dark:bg-stone-800/50" : "bg-amber-100 dark:bg-amber-900/40",
        ].join(" ")}
      >
        <p
          lang="pa"
          className={[
            "font-gurmukhi text-xl font-medium leading-relaxed",
            active === -1 ? "text-stone-600 dark:text-stone-300" : "text-amber-950 dark:text-amber-50",
          ].join(" ")}
        >
          {line.gurmukhi}
        </p>
        {settings.pronunciation && line.pronunciation && (
          <p lang="pa" className="font-gurmukhi text-sm font-medium text-orange-700 dark:text-yellow-300">
            {line.pronunciation}
          </p>
        )}
        {settings.transliteration && (
          <p className="text-sm text-amber-800/80 dark:text-amber-200/70">{line.transliteration}</p>
        )}
        {settings.english && line.english && (
          <p className="mt-0.5 text-sm text-stone-600 dark:text-stone-300">{line.english}</p>
        )}
      </div>
      <p aria-hidden="true" className="min-h-6 truncate font-gurmukhi text-sm text-stone-400 dark:text-stone-500">
        {next?.gurmukhi ?? ""}
      </p>
    </div>
  );
}

/* --- full paath (full screen) ------------------------------------- */

type FullPaathProps = {
  open: boolean;
  onClose: () => void;
  /** False for an uploaded recording: show the text without following it. */
  timed: boolean;
  time: number;
  duration: number;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onRewind: () => void;
  onPreviousLine: () => void;
  /** Go back to `time`; never moves forward. */
  onSeekBack: (time: number) => void;
  canPlay: boolean;
  loopsCompleted: number;
  settings: ReaderSettings;
  onSettingsChange: (patch: Partial<ReaderSettings>) => void;
};

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function FullPaath(props: FullPaathProps) {
  if (!props.open) return null;
  return createPortal(<FullPaathView {...props} />, document.body);
}

function FullPaathView({
  onClose,
  timed,
  time,
  duration,
  isPlaying,
  onTogglePlay,
  onRewind,
  onPreviousLine,
  onSeekBack,
  canPlay,
  loopsCompleted,
  settings,
  onSettingsChange,
}: FullPaathProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const rowRefs = useRef<(HTMLLIElement | null)[]>([]);
  const firstScroll = useRef(true);
  const [following, setFollowing] = useState(true);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const active = timed ? activeLineAt(time) : -1;
  // Lines already reached can be tapped to go back; later ones can't (no skipping ahead).
  const pastTheEnd = timed && TIMINGS !== null && time >= TIMINGS.end;
  const jumpableUpTo = pastTheEnd ? LINES.length - 1 : active;

  const jumpTo = useCallback(
    (index: number) => {
      const start = TIMINGS?.starts[index];
      if (start === undefined) return;
      onSeekBack(start);
      setFollowing(true);
    },
    [onSeekBack],
  );

  // While open: the page behind can't be scrolled, focused or read out.
  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const root = document.getElementById("root");
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (root) root.inert = true;
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      if (root) root.inert = false;
      previousFocus?.focus();
    };
  }, []);

  // Keep the current line centred while following. Before the first line
  // (including each time the recording loops back to the start), go to the top.
  useEffect(() => {
    if (!timed || !following) return;
    const behavior: ScrollBehavior = firstScroll.current || prefersReducedMotion() ? "auto" : "smooth";
    firstScroll.current = false;
    if (active === -1) {
      if (time < (TIMINGS?.starts[0] ?? 0)) scrollerRef.current?.scrollTo({ top: 0, behavior });
      return;
    }
    rowRefs.current[active]?.scrollIntoView({ block: "center", behavior });
    // `time` is read only to tell "before the start" from "after the end".
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, following, timed]);

  // Scrolling by hand stops following; "Follow along" turns it back on.
  const stopFollowing = () => {
    if (timed && following) setFollowing(false);
  };
  const onScrollerKeyDown = (e: KeyboardEvent) => {
    if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End"].includes(e.key)) stopFollowing();
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape") {
      e.stopPropagation();
      if (settingsOpen) setSettingsOpen(false);
      else onClose();
      return;
    }
    if (e.code === "Space" || e.key === " ") {
      // Space here plays/pauses instead of adding a jaap on the page behind.
      e.stopPropagation();
      const tag = (e.target as HTMLElement).tagName;
      if (tag === "BUTTON" || tag === "INPUT") return; // let the focused control handle it
      e.preventDefault();
      if (!e.repeat && canPlay) onTogglePlay();
    }
  };

  const progress = duration > 0 ? Math.min(time / duration, 1) : 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="full-paath-title"
      onKeyDown={onKeyDown}
      className="fixed inset-0 z-50 flex flex-col bg-[#FAF7F2] text-stone-800 dark:bg-stone-950 dark:text-stone-100"
    >
      {/* Header */}
      <div className="border-b border-amber-200/70 dark:border-stone-800">
        <div className="mx-auto flex w-full max-w-2xl items-center justify-between gap-3 px-4 py-3">
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close full paath"
            className="flex size-10 items-center justify-center rounded-full text-stone-500 hover:bg-stone-200/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 dark:text-stone-400 dark:hover:bg-stone-800"
          >
            <CloseIcon />
          </button>
          <h2 id="full-paath-title" className="text-sm font-semibold uppercase tracking-widest text-stone-500 dark:text-stone-400">
            Chaupai Sahib
          </h2>
          <button
            type="button"
            onClick={() => setSettingsOpen((o) => !o)}
            aria-expanded={settingsOpen}
            aria-controls="paath-settings"
            aria-label="Text settings"
            className={[
              "flex size-10 items-center justify-center rounded-full text-base font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400",
              settingsOpen
                ? "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300"
                : "text-stone-500 hover:bg-stone-200/60 dark:text-stone-400 dark:hover:bg-stone-800",
            ].join(" ")}
          >
            Aa
          </button>
        </div>
        {settingsOpen && (
          <SettingsPanel id="paath-settings" settings={settings} onChange={onSettingsChange} />
        )}
      </div>

      {/* Text */}
      <div
        ref={scrollerRef}
        tabIndex={-1}
        onWheel={stopFollowing}
        onTouchMove={stopFollowing}
        onKeyDown={onScrollerKeyDown}
        className="relative flex-1 overflow-y-auto overscroll-contain focus:outline-none"
      >
        <PaathLines active={active} jumpableUpTo={jumpableUpTo} onJump={jumpTo} settings={settings} rowRefs={rowRefs} />
      </div>

      {/* Transport */}
      <div className="border-t border-amber-200/70 dark:border-stone-800">
        <div className="relative mx-auto flex w-full max-w-2xl items-center gap-4 px-4 py-3">
          {timed && !following && (
            <button
              type="button"
              onClick={() => setFollowing(true)}
              className="absolute -top-14 left-1/2 -translate-x-1/2 rounded-full bg-amber-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-amber-600/25 hover:bg-amber-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400/50"
            >
              Follow along
            </button>
          )}
          <SeekBackButtons onPreviousLine={onPreviousLine} onRewind={onRewind} timed={timed} disabled={!canPlay} />
          <button
            type="button"
            onClick={onTogglePlay}
            disabled={!canPlay}
            aria-label={isPlaying ? "Pause" : "Play"}
            className="flex size-11 shrink-0 items-center justify-center rounded-full bg-amber-600 text-white shadow-md shadow-amber-600/25 hover:bg-amber-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-400/50 disabled:cursor-not-allowed disabled:bg-stone-300 disabled:shadow-none dark:disabled:bg-stone-700"
          >
            {isPlaying ? <PauseIcon /> : <PlayIcon />}
          </button>
          <div className="flex min-w-0 flex-1 flex-col gap-1.5">
            <div
              role="progressbar"
              aria-label="Playback progress"
              aria-valuemin={0}
              aria-valuemax={Math.round(duration)}
              aria-valuenow={Math.round(time)}
              className="h-1.5 w-full overflow-hidden rounded-full bg-amber-100 dark:bg-amber-900/40"
            >
              <div className="h-full rounded-full bg-amber-600" style={{ width: `${progress * 100}%` }} />
            </div>
            <div className="flex justify-between text-xs tabular-nums text-stone-500 dark:text-stone-400">
              <span>{formatTime(time)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>
          <span className="shrink-0 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold tabular-nums text-amber-800 dark:bg-amber-900/40 dark:text-amber-300">
            {loopsCompleted} {loopsCompleted === 1 ? "loop" : "loops"}
          </span>
        </div>
      </div>
    </div>
  );
}

type PaathLinesProps = {
  active: number;
  /** Lines up to this index can be tapped to go back to; -1 for none. */
  jumpableUpTo: number;
  onJump: (index: number) => void;
  settings: ReaderSettings;
  rowRefs: RefObject<(HTMLLIElement | null)[]>;
};

/** Every line of the paath. Memoised: it re-renders when the line changes, not every frame. */
const PaathLines = memo(function PaathLines({ active, jumpableUpTo, onJump, settings, rowRefs }: PaathLinesProps) {
  return (
    <ol className="mx-auto flex w-full max-w-2xl flex-col gap-1 px-4 pb-[40vh] pt-6">
      {LINES.map((line, i) => (
        <LineRow
          key={i}
          line={line}
          isActive={i === active}
          onJump={i <= jumpableUpTo ? () => onJump(i) : undefined}
          settings={settings}
          rowRef={(el) => {
            rowRefs.current[i] = el;
          }}
        />
      ))}
    </ol>
  );
});

type LineRowProps = {
  line: PaathLine;
  isActive: boolean;
  /** Set only for lines already reached: tapping one goes back to its start. */
  onJump?: () => void;
  settings: ReaderSettings;
  rowRef: (el: HTMLLIElement | null) => void;
};

function LineRow({ line, isActive, onJump, settings, rowRef }: LineRowProps) {
  const content = (
    <>
      <span
        lang="pa"
        className={[
          "block font-gurmukhi leading-relaxed",
          GURMUKHI_SIZE[settings.size],
          isActive ? "font-medium text-amber-950 dark:text-amber-50" : "text-stone-800 dark:text-stone-200",
        ].join(" ")}
      >
        {line.gurmukhi}
      </span>
      {settings.pronunciation && line.pronunciation && (
        <span lang="pa" className={`block ${SUB_SIZE[settings.size]} font-gurmukhi font-medium text-orange-700 dark:text-yellow-300`}>
          {line.pronunciation}
        </span>
      )}
      {settings.transliteration && (
        <span className={`block ${SUB_SIZE[settings.size]} text-amber-800/80 dark:text-amber-200/70`}>{line.transliteration}</span>
      )}
      {settings.english && line.english && (
        <span className={`block ${SUB_SIZE[settings.size]} mt-0.5 text-stone-600 dark:text-stone-300`}>{line.english}</span>
      )}
    </>
  );
  const box = "block w-full rounded-2xl px-4 py-3 text-left transition-colors duration-300";
  const activeBg = isActive ? "bg-amber-100 dark:bg-amber-900/40" : "";

  return (
    <li ref={rowRef} aria-current={isActive ? "true" : undefined}>
      {onJump ? (
        <button
          type="button"
          onClick={onJump}
          title="Go back to this line"
          className={[
            box,
            activeBg,
            "cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400",
            isActive ? "" : "hover:bg-stone-200/50 dark:hover:bg-stone-800/60",
          ].join(" ")}
        >
          {content}
        </button>
      ) : (
        <div className={[box, activeBg].join(" ")}>{content}</div>
      )}
    </li>
  );
}

/* --- settings panel ------------------------------------------------ */

type SettingsPanelProps = { id: string; settings: ReaderSettings; onChange: (patch: Partial<ReaderSettings>) => void };

const SIZES: { value: TextSize; label: string }[] = [
  { value: "md", label: "Small" },
  { value: "lg", label: "Medium" },
  { value: "xl", label: "Large" },
];

function SettingsPanel({ id, settings, onChange }: SettingsPanelProps) {
  return (
    <div id={id} className="mx-auto flex w-full max-w-2xl flex-col gap-3 px-4 pb-4">
      <Switch
        label="Pronunciation notes"
        checked={settings.pronunciation}
        onChange={(pronunciation) => onChange({ pronunciation })}
      />
      <Switch
        label="Transliteration"
        checked={settings.transliteration}
        onChange={(transliteration) => onChange({ transliteration })}
      />
      <Switch label="English" checked={settings.english} onChange={(english) => onChange({ english })} />
      <div className="flex items-center justify-between gap-3">
        <span id={`${id}-size`} className="text-sm text-stone-600 dark:text-stone-300">
          Text size
        </span>
        <div role="radiogroup" aria-labelledby={`${id}-size`} className="flex rounded-full bg-stone-200/60 p-0.5 dark:bg-stone-800">
          {SIZES.map(({ value, label }) => (
            <button
              key={value}
              type="button"
              role="radio"
              aria-checked={settings.size === value}
              onClick={() => onChange({ size: value })}
              className={[
                "rounded-full px-3 py-1 text-xs font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400",
                settings.size === value
                  ? "bg-white text-stone-800 shadow-sm dark:bg-stone-600 dark:text-stone-50"
                  : "text-stone-500 dark:text-stone-400",
              ].join(" ")}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function Switch({ label, checked, onChange }: { label: string; checked: boolean; onChange: (checked: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3">
      <span className="text-sm text-stone-600 dark:text-stone-300">{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={[
          "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-stone-950",
          checked ? "bg-amber-600" : "bg-stone-300 dark:bg-stone-600",
        ].join(" ")}
      >
        <span
          className={[
            "inline-block size-5 rounded-full bg-white shadow transition-transform dark:bg-stone-800",
            checked ? "translate-x-5.5" : "translate-x-0.5",
          ].join(" ")}
        />
      </button>
    </label>
  );
}

/* --- bits ---------------------------------------------------------- */

const formatTime = (seconds: number): string => {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
};

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" className="size-5">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

/* --- going back ---------------------------------------------------- */

type SeekBackProps = {
  onPreviousLine: () => void;
  onRewind: () => void;
  /** Read-along recording: "previous line"; otherwise it goes back to the start. */
  timed: boolean;
  disabled: boolean;
};

/** Back controls only: going forward would let a pass be skipped. */
export function SeekBackButtons({ onPreviousLine, onRewind, timed, disabled }: SeekBackProps) {
  const className =
    "flex size-9 shrink-0 items-center justify-center rounded-full text-amber-700 transition-colors hover:bg-amber-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 disabled:cursor-not-allowed disabled:text-stone-300 dark:text-amber-400 dark:hover:bg-amber-900/40 dark:disabled:text-stone-600";
  return (
    <div className="flex shrink-0 items-center">
      <button
        type="button"
        onClick={onPreviousLine}
        disabled={disabled}
        aria-label={timed ? "Previous line" : "Back to start"}
        title={timed ? "Previous line" : "Back to start"}
        className={className}
      >
        <PreviousIcon />
      </button>
      <button
        type="button"
        onClick={onRewind}
        disabled={disabled}
        aria-label="Back 10 seconds"
        title="Back 10 seconds"
        className={className}
      >
        <RewindIcon />
      </button>
    </div>
  );
}

function PreviousIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-5">
      <rect x="5" y="5" width="2.5" height="14" rx="1" />
      <path d="M19 6.14v11.72a1 1 0 0 1-1.52.85l-9.4-5.86a1 1 0 0 1 0-1.7l9.4-5.86A1 1 0 0 1 19 6.14Z" />
    </svg>
  );
}

function RewindIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-6">
      <path d="M3 12a9 9 0 1 0 3-6.7" />
      <path d="M3 3v5h5" />
      <text x="12" y="15.5" textAnchor="middle" fontSize="8" fontWeight="700" fill="currentColor" stroke="none">10</text>
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="ml-0.5 size-5">
      <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86A1 1 0 0 0 8 5.14Z" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-5">
      <rect x="6" y="5" width="4" height="14" rx="1" />
      <rect x="14" y="5" width="4" height="14" rx="1" />
    </svg>
  );
}
