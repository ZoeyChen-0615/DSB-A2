"use client";

import { useWorkouts } from "@/context/WorkoutContext";
import { exercises } from "@/lib/seedData";
import PageBackground from "@/components/PageBackground";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function WorkoutDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { workouts } = useWorkouts();
  const workout = workouts.find((w) => w.id === id);

  if (!workout) {
    return (
      <div className="py-20 text-center">
        <h1 className="text-2xl font-bold text-white">Workout not found</h1>
        <Link href="/workouts" className="mt-4 inline-block text-blue-400 hover:text-blue-300">
          Back to workouts
        </Link>
      </div>
    );
  }

  const totalSets = workout.entries.reduce((s, e) => s + (e.sets ?? 0), 0);
  const totalReps = workout.entries.reduce((s, e) => s + (e.reps ?? 0), 0);
  const totalVolume = workout.entries.reduce(
    (s, e) => s + (e.sets ?? 0) * (e.reps ?? 0) * (e.weight ?? 0),
    0
  );

  return (
    <div>
      <PageBackground src="/bg/workouts.jpg" />
      {/* Back link */}
      <Link
        href="/workouts"
        className="inline-flex items-center gap-1 text-sm font-medium text-green-400 hover:text-green-300"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        Workouts
      </Link>

      {/* Header */}
      <div className="mt-3">
        <h1 className="text-2xl font-bold text-white">{workout.name}</h1>
        <p className="mt-1 text-sm text-gray-400">
          {new Date(workout.date + "T00:00:00").toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
        {workout.notes && (
          <p className="mt-2 text-sm text-gray-300">{workout.notes}</p>
        )}
      </div>

      {/* Summary stats */}
      <div className="mt-6 grid grid-cols-4 gap-3">
        <div className="card-glass rounded-xl border border-white/5 p-4">
          <p className="text-xs text-gray-500">Duration</p>
          <p className="mt-1 text-xl font-bold text-white">{workout.duration}<span className="ml-1 text-xs font-normal text-gray-500">min</span></p>
        </div>
        <div className="card-glass rounded-xl border border-white/5 p-4">
          <p className="text-xs text-gray-500">Exercises</p>
          <p className="mt-1 text-xl font-bold text-white">{workout.entries.length}</p>
        </div>
        <div className="card-glass rounded-xl border border-white/5 p-4">
          <p className="text-xs text-gray-500">Total Sets</p>
          <p className="mt-1 text-xl font-bold text-green-400">{totalSets}</p>
        </div>
        {totalVolume > 0 && (
          <div className="card-glass rounded-xl border border-white/5 p-4">
            <p className="text-xs text-gray-500">Volume</p>
            <p className="mt-1 text-xl font-bold text-orange-400">{totalVolume.toLocaleString()}<span className="ml-1 text-xs font-normal text-gray-500">lb</span></p>
          </div>
        )}
      </div>

      {/* Exercise entries */}
      <div className="mt-8">
        <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
          Exercises
        </h2>
        <div className="divide-y divide-gray-800/60 card-glass rounded-xl border border-white/5">
          {workout.entries.map((entry, i) => {
            const exercise = exercises.find((ex) => ex.slug === entry.exerciseSlug);
            return (
              <Link
                key={i}
                href={`/exercises/${entry.exerciseSlug}`}
                className="flex items-center justify-between px-4 py-3.5 transition-colors hover:bg-gray-800/40"
              >
                <div>
                  <p className="font-medium text-white">{exercise?.name ?? entry.exerciseSlug}</p>
                  {entry.notes && (
                    <p className="mt-0.5 text-xs text-gray-500">{entry.notes}</p>
                  )}
                </div>
                <div className="flex items-center gap-5">
                  {entry.sets != null && (
                    <span className="text-sm">
                      <span className="font-semibold text-green-400">{entry.sets}</span>
                      <span className="ml-1 text-xs text-gray-500">sets</span>
                    </span>
                  )}
                  {entry.reps != null && (
                    <span className="text-sm">
                      <span className="font-semibold text-green-400">{entry.reps}</span>
                      <span className="ml-1 text-xs text-gray-500">rep</span>
                    </span>
                  )}
                  {entry.weight != null && (
                    <span className="text-sm">
                      <span className="font-bold text-orange-400">{entry.weight}</span>
                      <span className="ml-1 text-xs text-gray-500">lb</span>
                    </span>
                  )}
                  {entry.duration != null && (
                    <span className="text-sm">
                      <span className="font-bold text-green-400">{entry.duration}</span>
                      <span className="ml-1 text-xs text-gray-500">min</span>
                    </span>
                  )}
                  <svg className="h-4 w-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
