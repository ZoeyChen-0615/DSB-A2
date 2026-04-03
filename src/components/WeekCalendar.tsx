"use client";

import { useState } from "react";
import { Workout } from "@/lib/types";

const DAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function getMonday(date: Date): Date {
  const d = new Date(date);
  const day = d.getDay();
  const diff = day === 0 ? -6 : 1 - day; // Monday = 1
  d.setDate(d.getDate() + diff);
  d.setHours(0, 0, 0, 0);
  return d;
}

function formatWeekRange(monday: Date): string {
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);

  const opts: Intl.DateTimeFormatOptions = { month: "short", day: "numeric" };
  const monStr = monday.toLocaleDateString("en-US", opts);
  const sunStr = sunday.toLocaleDateString("en-US", {
    ...opts,
    year: "numeric",
  });
  return `${monStr} – ${sunStr}`;
}

export default function WeekCalendar({ workouts }: { workouts: Workout[] }) {
  const [weekOffset, setWeekOffset] = useState(0);

  const today = new Date();
  const currentMonday = getMonday(today);
  const displayMonday = new Date(currentMonday);
  displayMonday.setDate(currentMonday.getDate() + weekOffset * 7);

  // Build set of workout dates for this week
  const workoutDates = new Set<string>();
  const workoutCounts = new Map<string, number>();
  workouts.forEach((w) => {
    const d = w.date; // "YYYY-MM-DD"
    workoutDates.add(d);
    workoutCounts.set(d, (workoutCounts.get(d) ?? 0) + 1);
  });

  // Generate 7 days starting from displayMonday
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(displayMonday);
    d.setDate(displayMonday.getDate() + i);
    return d;
  });

  const todayStr = today.toISOString().split("T")[0];
  const isCurrentWeek = weekOffset === 0;

  return (
    <div className="rounded-xl border border-gray-800 bg-gray-900 p-6">
      {/* Header with navigation */}
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-gray-400">Workout Calendar</h3>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setWeekOffset((o) => o - 1)}
            className="rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-gray-800 hover:text-white"
            aria-label="Previous week"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <span className="min-w-[180px] text-center text-sm text-gray-300">
            {formatWeekRange(displayMonday)}
          </span>
          <button
            onClick={() => setWeekOffset((o) => o + 1)}
            disabled={isCurrentWeek}
            className="rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-gray-800 hover:text-white disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-gray-400"
            aria-label="Next week"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Calendar grid */}
      <div className="mt-5 grid grid-cols-7 gap-2">
        {days.map((day, i) => {
          const dateStr = day.toISOString().split("T")[0];
          const hasWorkout = workoutDates.has(dateStr);
          const count = workoutCounts.get(dateStr) ?? 0;
          const isToday = dateStr === todayStr;
          const isFuture = day > today;

          return (
            <div key={i} className="flex flex-col items-center gap-2">
              <span className="text-xs text-gray-500">{DAY_LABELS[i]}</span>
              <div
                className={`flex h-12 w-full items-center justify-center rounded-lg text-sm font-medium transition-colors ${
                  hasWorkout
                    ? "bg-blue-600 text-white"
                    : isToday
                      ? "border border-blue-500/50 bg-gray-800 text-white"
                      : isFuture
                        ? "bg-gray-800/40 text-gray-600"
                        : "bg-gray-800 text-gray-500"
                }`}
              >
                {day.getDate()}
              </div>
              {hasWorkout && (
                <span className="text-[10px] text-blue-400">
                  {count} {count === 1 ? "workout" : "workouts"}
                </span>
              )}
              {!hasWorkout && <span className="text-[10px] text-transparent">-</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
