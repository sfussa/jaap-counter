import { useCallback, useState } from "react";
import { CHAUPAI_SAHIB } from "./chaupaiSahib.ts";
import { CHAUPAI_SAHIB_TIMINGS } from "./chaupaiSahibTimings.ts";

/** True when the paath has start times for every line. */
export const PAATH_IS_TIMED =
  CHAUPAI_SAHIB_TIMINGS !== null && CHAUPAI_SAHIB_TIMINGS.starts.length === CHAUPAI_SAHIB.length;

/** Index of the line being recited at `time`; -1 before the first line or after the end. */
export function activeLineAt(time: number): number {
  const timings = CHAUPAI_SAHIB_TIMINGS;
  if (!PAATH_IS_TIMED || !timings || time >= timings.end) return -1;
  const { starts } = timings;
  let lo = 0;
  let hi = starts.length - 1;
  let found = -1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (starts[mid] <= time) {
      found = mid;
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
  return found;
}

/* --- display settings -------------------------------------------- */

export type TextSize = "md" | "lg" | "xl";
export type ReaderSettings = { pronunciation: boolean; transliteration: boolean; english: boolean; size: TextSize };

const SETTINGS_KEY = "paath-reader-settings";
const DEFAULT_SETTINGS: ReaderSettings = { pronunciation: false, transliteration: true, english: false, size: "lg" };

function loadSettings(): ReaderSettings {
  try {
    const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY) ?? "null") as Partial<ReaderSettings> | null;
    return { ...DEFAULT_SETTINGS, ...saved };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

/** Which lines of text to show and how big, remembered on this device. */
export function useReaderSettings(): [ReaderSettings, (patch: Partial<ReaderSettings>) => void] {
  const [settings, setSettings] = useState(loadSettings);
  const update = useCallback((patch: Partial<ReaderSettings>) => {
    setSettings((s) => {
      const next = { ...s, ...patch };
      try {
        localStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
      } catch {
        // Private mode etc.: the choice just won't be remembered.
      }
      return next;
    });
  }, []);
  return [settings, update];
}
