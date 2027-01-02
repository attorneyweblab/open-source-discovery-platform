"use client";

import { useSyncExternalStore } from "react";
import { formatDate } from "@/lib/projectHelpers";

const dayMs = 86_400_000;

function subscribeToDayChange(onChange: () => void) {
  let timer: number;

  function scheduleMidnight() {
    timer = window.setTimeout(
      () => {
        onChange();
        scheduleMidnight();
      },
      dayMs - (Date.now() % dayMs),
    );
  }

  scheduleMidnight();
  return () => window.clearTimeout(timer);
}

export function RelativeDate({
  date,
  prefix = "Added ",
}: {
  date: string;
  prefix?: string;
}) {
  const fullDate = formatDate(date);
  // ISO date-only strings start at midnight UTC. Keep the full date through hydration.
  const today = useSyncExternalStore(
    subscribeToDayChange,
    () => Math.floor(Date.now() / dayMs),
    () => null,
  );

  let label = fullDate;
  if (today !== null) {
    // Count whole days from the date part only, so a timestamp never
    // produces a fractional number of days.
    const days = today - Date.parse(date.slice(0, 10)) / dayMs;
    if (days >= 0) {
      if (days >= 365) {
        label = new Intl.RelativeTimeFormat("en-GB", {
          numeric: "always",
        }).format(-Math.floor(days / 365), "year");
      } else if (days >= 30) {
        label = new Intl.RelativeTimeFormat("en-GB", {
          numeric: "always",
        }).format(-Math.floor(days / 30), "month");
      } else {
        label = new Intl.RelativeTimeFormat("en-GB", {
          numeric: "auto",
        }).format(-days, "day");
      }
      if (!prefix) {
        label = label.charAt(0).toUpperCase() + label.slice(1);
      }
    }
  }

  return (
    <time dateTime={date} title={fullDate}>
      {prefix}
      {label}
    </time>
  );
}
