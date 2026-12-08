"use client";

import { useSyncExternalStore } from "react";

import {
  formatClock,
  formatHour,
  HOME_ZONE,
  type HourRange,
  rangeInHomeZone,
  toTrackSegment,
} from "@/lib/timezones";

import styles from "./TimeZoneSection.module.css";

const TRACK_WINDOW: HourRange = { start: 6, end: 24 };
const TRACK_LABELS = ["06:00", "12:00", "18:00", "24:00"];
const OFFICE_DAY: HourRange = { start: 9, end: 17 };
/** Used for the server render and before hydration, so markup is deterministic. */
const REFERENCE_DATE = new Date("2026-01-15T12:00:00Z");

const minuteNow = () => Math.floor(Date.now() / 60_000) * 60_000;
const subscribe = (onChange: () => void) => {
  const id = window.setInterval(onChange, 15_000);
  return () => window.clearInterval(id);
};

type Row = { label: string; zone: string; hours: HourRange; isMe?: boolean };

export type LiveOverlapProps = { workingHours: HourRange; now?: Date };

/** Live Kirkuk clock plus bars comparing Saad's hours with London and New York office hours. */
export function LiveOverlap({ workingHours, now }: LiveOverlapProps) {
  const liveMinute = useSyncExternalStore(subscribe, minuteNow, () => null);
  const current = now ?? (liveMinute === null ? null : new Date(liveMinute));
  const dateForBars = current ?? REFERENCE_DATE;

  const rows: Row[] = [
    { label: "Me (Kirkuk)", zone: HOME_ZONE, hours: workingHours, isMe: true },
    { label: "London", zone: "Europe/London", hours: OFFICE_DAY },
    { label: "New York", zone: "America/New_York", hours: OFFICE_DAY },
  ];

  return (
    <div className={styles.panel}>
      <p className={styles.clock}>
        <time className={styles.time} dateTime={current?.toISOString()}>
          {current ? formatClock(current) : "--:--"}
        </time>
        <span className={styles.clockLabel}>in Kirkuk now</span>
      </p>
      <ul className={styles.rows} aria-label="Working hours shown in Kirkuk time">
        {rows.map((row) => {
          const range = rangeInHomeZone(row.zone, row.hours, dateForBars);
          const segment = toTrackSegment(range, TRACK_WINDOW);
          return (
            <li key={row.label} className={styles.row}>
              <span className={styles.rowLabel}>{row.label}</span>
              <span className={styles.track} aria-hidden="true">
                {segment ? (
                  <span
                    className={row.isMe ? `${styles.bar} ${styles.me}` : styles.bar}
                    style={{ left: `${segment.left}%`, width: `${segment.width}%` }}
                  />
                ) : null}
              </span>
              <span className="visually-hidden">
                {`${formatHour(range.start)} to ${formatHour(range.end)} Kirkuk time`}
              </span>
            </li>
          );
        })}
      </ul>
      <div className={styles.scale} aria-hidden="true">
        <span />
        <span className={styles.ticks}>
          {TRACK_LABELS.map((label) => (
            <span key={label}>{label}</span>
          ))}
        </span>
      </div>
    </div>
  );
}
