"use client";

import { useWorkouts } from "@/context/WorkoutContext";
import { exercises } from "@/lib/seedData";
import PageBackground from "@/components/PageBackground";

export default function ProgressPage() {
  const { workouts } = useWorkouts();

  // --- Category breakdown ---
  const categoryMinutes: Record<string, number> = {};
  const categorySets: Record<string, number> = {};
  workouts.forEach((w) => {
    w.entries.forEach((entry) => {
      const ex = exercises.find((e) => e.slug === entry.exerciseSlug);
      if (!ex) return;
      categorySets[ex.category] = (categorySets[ex.category] ?? 0) + (entry.sets ?? 0);
    });
    // Approximate: distribute workout duration evenly across entries
    const perEntry = w.entries.length > 0 ? w.duration / w.entries.length : 0;
    w.entries.forEach((entry) => {
      const ex = exercises.find((e) => e.slug === entry.exerciseSlug);
      if (!ex) return;
      categoryMinutes[ex.category] = (categoryMinutes[ex.category] ?? 0) + perEntry;
    });
  });

  const sortedCategories = Object.entries(categoryMinutes).sort(
    (a, b) => b[1] - a[1]
  );
  const maxMinutes = sortedCategories[0]?.[1] ?? 1;

  // --- Most-used exercises ---
  const exerciseCount: Record<string, number> = {};
  workouts.forEach((w) => {
    w.entries.forEach((entry) => {
      exerciseCount[entry.exerciseSlug] =
        (exerciseCount[entry.exerciseSlug] ?? 0) + 1;
    });
  });
  const topExercises = Object.entries(exerciseCount)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8);
  const maxCount = topExercises[0]?.[1] ?? 1;

  // --- Weekly volume (last 4 weeks) ---
  const weeklyData: { label: string; minutes: number; count: number }[] = [];
  const today = new Date();
  for (let i = 3; i >= 0; i--) {
    const weekStart = new Date(today);
    const day = weekStart.getDay();
    const diff = day === 0 ? -6 : 1 - day;
    weekStart.setDate(weekStart.getDate() + diff - i * 7);
    weekStart.setHours(0, 0, 0, 0);
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 7);

    const weekWorkouts = workouts.filter((w) => {
      const d = new Date(w.date);
      return d >= weekStart && d < weekEnd;
    });

    const label = weekStart.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });

    weeklyData.push({
      label,
      minutes: weekWorkouts.reduce((s, w) => s + w.duration, 0),
      count: weekWorkouts.length,
    });
  }
  const maxWeeklyMin = Math.max(1, ...weeklyData.map((w) => w.minutes));

  // --- Personal records ---
  const prMap: Record<string, { weight: number; date: string }> = {};
  workouts.forEach((w) => {
    w.entries.forEach((entry) => {
      if (!entry.weight) return;
      const current = prMap[entry.exerciseSlug];
      if (!current || entry.weight > current.weight) {
        prMap[entry.exerciseSlug] = { weight: entry.weight, date: w.date };
      }
    });
  });
  const personalRecords = Object.entries(prMap)
    .sort((a, b) => b[1].weight - a[1].weight)
    .slice(0, 6);

  const categoryColors: Record<string, string> = {
    Chest: "bg-red-500",
    Back: "bg-amber-500",
    Legs: "bg-green-500",
    Arms: "bg-purple-500",
    Shoulders: "bg-blue-500",
    Core: "bg-orange-500",
    Cardio: "bg-teal-500",
  };

  return (
    <div>
      <PageBackground src="/bg/progress.jpg" />
      <h1 className="text-3xl font-bold text-white">Progress</h1>
      <p className="mt-1 text-gray-400">Track your trends and personal records</p>

      {/* Weekly volume bar chart */}
      <div className="mt-8 card-glass rounded-xl border border-white/5 p-6">
        <h2 className="text-sm font-medium text-gray-400">Weekly Volume (Last 4 Weeks)</h2>
        <div className="mt-5 flex items-end gap-3">
          {weeklyData.map((week, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-2">
              <span className="text-xs text-gray-400">{week.minutes} min</span>
              <div
                className="w-full rounded-t-md bg-blue-600 transition-all"
                style={{
                  height: `${Math.max(8, (week.minutes / maxWeeklyMin) * 140)}px`,
                }}
              />
              <span className="text-xs text-gray-500">{week.label}</span>
              <span className="text-[10px] text-gray-600">
                {week.count} {week.count === 1 ? "session" : "sessions"}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Category breakdown */}
        <div className="card-glass rounded-xl border border-white/5 p-6">
          <h2 className="text-sm font-medium text-gray-400">Time by Category</h2>
          <div className="mt-5 space-y-3">
            {sortedCategories.map(([cat, minutes]) => (
              <div key={cat}>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-300">{cat}</span>
                  <span className="text-gray-500">{Math.round(minutes)} min</span>
                </div>
                <div className="mt-1 h-2 rounded-full bg-gray-800">
                  <div
                    className={`h-2 rounded-full ${categoryColors[cat] ?? "bg-gray-500"}`}
                    style={{ width: `${(minutes / maxMinutes) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Most-used exercises */}
        <div className="card-glass rounded-xl border border-white/5 p-6">
          <h2 className="text-sm font-medium text-gray-400">Most-Used Exercises</h2>
          <div className="mt-5 space-y-3">
            {topExercises.map(([slug, count]) => {
              const ex = exercises.find((e) => e.slug === slug);
              return (
                <div key={slug}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-300">{ex?.name ?? slug}</span>
                    <span className="text-gray-500">
                      {count}x
                    </span>
                  </div>
                  <div className="mt-1 h-2 rounded-full bg-gray-800">
                    <div
                      className="h-2 rounded-full bg-blue-500"
                      style={{ width: `${(count / maxCount) * 100}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Personal Records */}
      {personalRecords.length > 0 && (
        <div className="mt-6 card-glass rounded-xl border border-white/5 p-6">
          <h2 className="text-sm font-medium text-gray-400">Personal Records</h2>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {personalRecords.map(([slug, pr]) => {
              const ex = exercises.find((e) => e.slug === slug);
              return (
                <div
                  key={slug}
                  className="rounded-lg border border-gray-800 bg-gray-950 p-4"
                >
                  <p className="text-sm text-gray-400">{ex?.name ?? slug}</p>
                  <p className="mt-1 text-2xl font-bold text-white">{pr.weight} lbs</p>
                  <p className="mt-0.5 text-xs text-gray-600">
                    {new Date(pr.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
