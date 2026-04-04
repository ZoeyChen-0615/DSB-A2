"use client";

import { useWorkouts } from "@/context/WorkoutContext";
import { exercises } from "@/lib/seedData";
import PageBackground from "@/components/PageBackground";
import Link from "next/link";

type PR = {
  exerciseSlug: string;
  weight: number;
  reps: number;
  sets: number;
  date: string;
  workoutId: string;
  workoutName: string;
};

export default function RecordsPage() {
  const { workouts } = useWorkouts();

  // Build PR map: best weight per exercise
  const prMap = new Map<string, PR>();
  workouts.forEach((w) => {
    w.entries.forEach((entry) => {
      if (!entry.weight) return;
      const current = prMap.get(entry.exerciseSlug);
      if (!current || entry.weight > current.weight) {
        prMap.set(entry.exerciseSlug, {
          exerciseSlug: entry.exerciseSlug,
          weight: entry.weight,
          reps: entry.reps ?? 0,
          sets: entry.sets ?? 0,
          date: w.date,
          workoutId: w.id,
          workoutName: w.name,
        });
      }
    });
  });

  const allPRs = [...prMap.values()].sort((a, b) => b.weight - a.weight);

  // Recent PRs — set within last 7 days
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  const recentPRs = allPRs.filter(
    (pr) => new Date(pr.date) >= sevenDaysAgo
  );

  // Volume records: total volume per exercise (sets * reps * weight) across all sessions
  const volumeMap = new Map<string, number>();
  workouts.forEach((w) => {
    w.entries.forEach((entry) => {
      const vol = (entry.sets ?? 0) * (entry.reps ?? 0) * (entry.weight ?? 0);
      if (vol > 0) {
        volumeMap.set(
          entry.exerciseSlug,
          (volumeMap.get(entry.exerciseSlug) ?? 0) + vol
        );
      }
    });
  });
  const topVolume = [...volumeMap.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const medals = ["🥇", "🥈", "🥉"];

  return (
    <div>
      <PageBackground src="/bg/records.jpg" />
      <h1 className="text-3xl font-bold text-white">Personal Records</h1>
      <p className="mt-1 text-gray-400">Your all-time bests</p>

      {/* Recent PRs */}
      {recentPRs.length > 0 && (
        <div className="mt-8">
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
            Recent PRs (Last 7 Days)
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {recentPRs.map((pr) => {
              const ex = exercises.find((e) => e.slug === pr.exerciseSlug);
              return (
                <Link
                  key={pr.exerciseSlug}
                  href={`/exercises/${pr.exerciseSlug}`}
                  className="relative overflow-hidden rounded-xl border border-yellow-800/40 bg-gradient-to-br from-yellow-900/20 to-gray-900 p-5 transition-colors hover:border-yellow-700/50"
                >
                  <div className="absolute right-4 top-3 text-3xl opacity-30">
                    ⭐
                  </div>
                  <p className="text-sm text-yellow-400/80">New PR!</p>
                  <p className="mt-1 text-lg font-bold text-white">
                    {ex?.name ?? pr.exerciseSlug}
                  </p>
                  <div className="mt-2 flex items-baseline gap-1">
                    <span className="text-3xl font-bold text-orange-400">
                      {pr.weight}
                    </span>
                    <span className="text-sm text-gray-500">lb</span>
                  </div>
                  <p className="mt-1 text-xs text-gray-500">
                    {pr.sets} sets x {pr.reps} reps ·{" "}
                    {new Date(pr.date + "T00:00:00").toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {/* Heaviest Lifts Leaderboard */}
      <div className="mt-8">
        <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
          Heaviest Lifts
        </h2>
        {allPRs.length > 0 ? (
          <div className="divide-y divide-gray-800/60 card-glass rounded-xl border border-white/5">
            {allPRs.map((pr, i) => {
              const ex = exercises.find((e) => e.slug === pr.exerciseSlug);
              return (
                <Link
                  key={pr.exerciseSlug}
                  href={`/exercises/${pr.exerciseSlug}`}
                  className="flex items-center gap-4 px-4 py-3.5 transition-colors hover:bg-gray-800/40"
                >
                  {/* Rank */}
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center">
                    {i < 3 ? (
                      <span className="text-xl">{medals[i]}</span>
                    ) : (
                      <span className="text-sm font-semibold text-gray-600">
                        {i + 1}
                      </span>
                    )}
                  </div>

                  {/* Exercise name */}
                  <div className="flex-1">
                    <p className="font-medium text-white">
                      {ex?.name ?? pr.exerciseSlug}
                    </p>
                    <p className="text-xs text-gray-500">
                      {pr.sets}x{pr.reps} ·{" "}
                      {new Date(pr.date + "T00:00:00").toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                      })}
                    </p>
                  </div>

                  {/* Weight */}
                  <div className="text-right">
                    <span className="text-lg font-bold text-orange-400">
                      {pr.weight}
                    </span>
                    <span className="ml-1 text-xs text-gray-500">lb</span>
                  </div>

                  <svg
                    className="h-4 w-4 shrink-0 text-gray-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="card-glass rounded-xl border border-white/5 p-12 text-center">
            <p className="text-gray-500">
              No records yet. Log some weighted exercises!
            </p>
          </div>
        )}
      </div>

      {/* Total Volume Leaderboard */}
      {topVolume.length > 0 && (
        <div className="mt-8">
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
            Most Total Volume
          </h2>
          <div className="divide-y divide-gray-800/60 card-glass rounded-xl border border-white/5">
            {topVolume.map(([slug, volume], i) => {
              const ex = exercises.find((e) => e.slug === slug);
              const maxVol = topVolume[0][1];
              return (
                <Link
                  key={slug}
                  href={`/exercises/${slug}`}
                  className="block px-4 py-3.5 transition-colors hover:bg-gray-800/40"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-semibold text-gray-600 w-5 text-center">
                        {i + 1}
                      </span>
                      <span className="font-medium text-white">
                        {ex?.name ?? slug}
                      </span>
                    </div>
                    <span className="text-sm font-bold text-green-400">
                      {volume.toLocaleString()}
                      <span className="ml-1 text-xs font-normal text-gray-500">
                        lb
                      </span>
                    </span>
                  </div>
                  {/* Volume bar */}
                  <div className="mt-2 ml-8 h-1.5 rounded-full bg-gray-800">
                    <div
                      className="h-1.5 rounded-full bg-green-500/60"
                      style={{ width: `${(volume / maxVol) * 100}%` }}
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
