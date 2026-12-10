"use client";

import { useSyncExternalStore } from "react";

import { describeDifference, formatClock, HOME_ZONE, hoursBehindHome } from "@/lib/timezones";

import styles from "./LiveClocks.module.css";

const ABROAD = [
  { city: "London", zone: "Europe/London" },
  { city: "New York", zone: "America/New_York" },
] as const;

const minuteNow = () => Math.floor(Date.now() / 60_000) * 60_000;
const subscribe = (onChange: () => void) => {
  const id = window.setInterval(onChange, 15_000);
  return () => window.clearInterval(id);
};

export type LiveClocksProps = { now?: Date };

/**
 * Compact table of the time in Kirkuk, London and New York, daylight saving included.
 * The server renders placeholders (no clock exists there), so hydration never mismatches.
 */
export function LiveClocks({ now }: LiveClocksProps) {
  const liveMinute = useSyncExternalStore(subscribe, minuteNow, () => null);
  const current = now ?? (liveMinute === null ? null : new Date(liveMinute));
  const iso = current?.toISOString();

  return (
    <ul className={styles.rows} aria-label="Current time in Kirkuk, London and New York">
      <li className={`${styles.row} ${styles.home}`}>
        <span className={styles.city}>Kirkuk</span>
        <time className={styles.time} dateTime={iso}>
          {current ? formatClock(current, HOME_ZONE) : "--:--"}
        </time>
        <span className={styles.diff}>my time</span>
      </li>
      {ABROAD.map(({ city, zone }) => (
        <li key={zone} className={styles.row}>
          <span className={styles.city}>{city}</span>
          <time className={styles.time} dateTime={iso}>
            {current ? formatClock(current, zone) : "--:--"}
          </time>
          <span className={styles.diff}>{current ? describeDifference(hoursBehindHome(zone, current)) : null}</span>
        </li>
      ))}
    </ul>
  );
}
