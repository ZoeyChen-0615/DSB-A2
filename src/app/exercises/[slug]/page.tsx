"use client";

import { useWorkouts } from "@/context/WorkoutContext";
import { exercises } from "@/lib/seedData";
import PageBackground from "@/components/PageBackground";
import Link from "next/link";
import { useParams } from "next/navigation";

function formatDateLabel(dateStr: string): string {
  const date = new Date(dateStr + "T00:00:00");
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  if (date.getTime() === today.getTime()) return "TODAY";
  if (date.getTime() === yesterday.getTime()) return "YESTERDAY";
  return date
    .toLocaleDateString("en-US", { weekday: "long" })
    .toUpperCase();
}

function formatFullDate(dateStr: string): string {
  return new Date(dateStr + "T00:00:00").toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

export default function ExerciseDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { workouts } = useWorkouts();

  const exercise = exercises.find((ex) => ex.slug === slug);

  if (!exercise) {
    return (
      <div className="py-20 text-center">
        <h1 className="text-2xl font-bold text-white">Exercise not found</h1>
        <Link href="/exercises" className="mt-4 inline-block text-blue-400 hover:text-blue-300">
          Back to exercises
        </Link>
      </div>
    );
  }

  // Find all workouts containing this exercise
  const history = workouts
    .filter((w) => w.entries.some((e) => e.exerciseSlug === slug))
    .map((w) => ({
      workout: w,
      entry: w.entries.find((e) => e.exerciseSlug === slug)!,
    }))
    .sort((a, b) => new Date(b.workout.date).getTime() - new Date(a.workout.date).getTime());

  // Stats
  const totalSets = history.reduce((sum, h) => sum + (h.entry.sets ?? 0), 0);
  const totalReps = history.reduce((sum, h) => sum + (h.entry.reps ?? 0), 0);
  const maxWeight = Math.max(0, ...history.map((h) => h.entry.weight ?? 0));
  const totalVolume = history.reduce(
    (sum, h) => sum + (h.entry.sets ?? 0) * (h.entry.reps ?? 0) * (h.entry.weight ?? 0),
    0
  );
  const lbPerRep = totalReps > 0 ? Math.round(totalVolume / totalReps) : 0;

  // Compare latest vs previous
  const latest = history[0];
  const previous = history[1];

  const latestSets = latest?.entry.sets ?? 0;
  const prevSets = previous?.entry.sets ?? 0;
  const setsChange = prevSets > 0 ? Math.round(((latestSets - prevSets) / prevSets) * 100) : 0;

  const latestReps = latest?.entry.reps ?? 0;
  const prevReps = previous?.entry.reps ?? 0;
  const repsChange = prevReps > 0 ? Math.round(((latestReps - prevReps) / prevReps) * 100) : 0;

  const latestWeight = latest?.entry.weight ?? 0;
  const prevWeight = previous?.entry.weight ?? 0;
  const weightChange = prevWeight > 0 ? Math.round(((latestWeight - prevWeight) / prevWeight) * 100) : 0;

  const latestVolume = latestSets * latestReps * latestWeight;
  const prevVolume = prevSets * prevReps * prevWeight;
  const volumeChange = prevVolume > 0 ? Math.round(((latestVolume - prevVolume) / prevVolume) * 100) : 0;

  // Group history by date
  const grouped = history.reduce<Record<string, typeof history>>((acc, h) => {
    const date = h.workout.date;
    if (!acc[date]) acc[date] = [];
    acc[date].push(h);
    return acc;
  }, {});
  const groupedDates = Object.keys(grouped).sort(
    (a, b) => new Date(b).getTime() - new Date(a).getTime()
  );

  return (
    <div>
      <PageBackground src="/bg/exercises.jpg" />
      {/* Header */}
      <Link
        href="/exercises"
        className="inline-flex items-center gap-1 text-sm font-medium text-green-400 hover:text-green-300"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        Exercises
      </Link>

      <h1 className="mt-3 text-2xl font-bold text-white">{exercise.name}</h1>

      {/* Compared to Previous — only show if at least 2 sessions */}
      {history.length >= 2 && (
        <div className="mt-6 card-glass rounded-xl border border-white/5 p-5">
          <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
            </svg>
            Compared to Previous
          </div>
          <div className="grid grid-cols-2 gap-4">
            <CompareStatCard
              label="Sets"
              value={latestSets}
              change={setsChange}
              color="red"
            />
            <CompareStatCard
              label="Reps"
              value={latestReps}
              change={repsChange}
              color="green"
            />
            <CompareStatCard
              label="Volume (lb)"
              value={latestVolume}
              change={volumeChange}
              color="yellow"
            />
            <CompareStatCard
              label="lb/rep"
              value={lbPerRep}
              change={weightChange}
              color="green"
            />
          </div>
        </div>
      )}

      {/* Quick stats row for exercises with fewer than 2 sessions */}
      {history.length > 0 && history.length < 2 && (
        <div className="mt-6 grid grid-cols-3 gap-3">
          <div className="card-glass rounded-xl border border-white/5 p-4">
            <p className="text-xs text-gray-500">Sessions</p>
            <p className="mt-1 text-xl font-bold text-white">{history.length}</p>
          </div>
          <div className="card-glass rounded-xl border border-white/5 p-4">
            <p className="text-xs text-gray-500">Total Sets</p>
            <p className="mt-1 text-xl font-bold text-white">{totalSets}</p>
          </div>
          {maxWeight > 0 && (
            <div className="card-glass rounded-xl border border-white/5 p-4">
              <p className="text-xs text-gray-500">Best</p>
              <p className="mt-1 text-xl font-bold text-orange-400">{maxWeight} lb</p>
            </div>
          )}
        </div>
      )}

      {/* History grouped by date */}
      <div className="mt-8 space-y-6">
        {groupedDates.map((date) => (
          <div key={date}>
            <div className="mb-2 flex items-center gap-2">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                {formatDateLabel(date)}
              </h3>
              <span className="text-xs text-gray-600">{formatFullDate(date)}</span>
              <svg className="h-3 w-3 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </div>
            <div className="divide-y divide-gray-800/60 card-glass rounded-xl border border-white/5">
              {grouped[date].map((h, i) => (
                <Link
                  key={`${h.workout.id}-${i}`}
                  href={`/workouts/${h.workout.id}`}
                  className="flex items-center justify-between px-4 py-3.5 transition-colors hover:bg-gray-800/40"
                >
                  <span className="text-sm text-gray-400">{h.workout.name}</span>
                  <div className="flex items-center gap-5">
                    {h.entry.sets != null && (
                      <span className="text-sm">
                        <span className="font-semibold text-green-400">{h.entry.sets}</span>
                        <span className="ml-1 text-xs text-gray-500">sets</span>
                      </span>
                    )}
                    {h.entry.reps != null && (
                      <span className="text-sm">
                        <span className="font-semibold text-green-400">{h.entry.reps}</span>
                        <span className="ml-1 text-xs text-gray-500">rep</span>
                      </span>
                    )}
                    {h.entry.weight != null && (
                      <span className="text-sm">
                        <span className="font-bold text-orange-400">{h.entry.weight}</span>
                        <span className="ml-1 text-xs text-gray-500">lb</span>
                      </span>
                    )}
                    {h.entry.duration != null && (
                      <span className="text-sm">
                        <span className="font-bold text-green-400">{h.entry.duration}</span>
                        <span className="ml-1 text-xs text-gray-500">min</span>
                      </span>
                    )}
                    <svg className="h-4 w-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ))}

        {history.length === 0 && (
          <div className="card-glass rounded-xl border border-white/5 p-12 text-center">
            <p className="text-gray-500">No history yet. Log a workout with this exercise!</p>
          </div>
        )}
      </div>
    </div>
  );
}

function CompareStatCard({
  label,
  value,
  change,
  color,
}: {
  label: string;
  value: number;
  change: number;
  color: "red" | "green" | "yellow";
}) {
  const barColors = {
    red: "bg-red-500",
    green: "bg-green-500",
    yellow: "bg-yellow-500",
  };

  const changeColor =
    change > 0 ? "text-green-400" : change < 0 ? "text-red-400" : "text-gray-500";

  const arrow = change > 0 ? "\u25B2" : change < 0 ? "\u25BC" : "";

  return (
    <div className="flex gap-3">
      <div className={`w-1 rounded-full ${barColors[color]}`} />
      <div>
        <p className="text-xs text-gray-500">{label}</p>
        <p className="text-lg font-bold text-white">{value.toLocaleString()}</p>
        <p className={`text-xs ${changeColor}`}>
          {arrow} {Math.abs(change)}%
        </p>
      </div>
    </div>
  );
}
