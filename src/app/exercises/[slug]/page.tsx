"use client";

import { useWorkouts } from "@/context/WorkoutContext";
import { exercises } from "@/lib/seedData";
import Link from "next/link";
import { useParams } from "next/navigation";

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

  // Calculate personal best (max weight)
  const maxWeight = Math.max(0, ...history.map((h) => h.entry.weight ?? 0));
  const totalSets = history.reduce((sum, h) => sum + (h.entry.sets ?? 0), 0);

  return (
    <div>
      <Link href="/exercises" className="text-sm text-gray-400 hover:text-white">
        &larr; Back to exercises
      </Link>

      <div className="mt-4">
        <h1 className="text-3xl font-bold text-white">{exercise.name}</h1>
        <span className="mt-2 inline-block rounded-md bg-gray-800 px-2.5 py-1 text-sm text-gray-300">
          {exercise.category}
        </span>
      </div>

      {/* Quick stats */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-gray-800 bg-gray-900 p-5">
          <p className="text-sm text-gray-500">Times Performed</p>
          <p className="mt-1 text-2xl font-bold text-white">{history.length}</p>
        </div>
        <div className="rounded-xl border border-gray-800 bg-gray-900 p-5">
          <p className="text-sm text-gray-500">Total Sets</p>
          <p className="mt-1 text-2xl font-bold text-white">{totalSets}</p>
        </div>
        {maxWeight > 0 && (
          <div className="rounded-xl border border-gray-800 bg-gray-900 p-5">
            <p className="text-sm text-gray-500">Personal Best</p>
            <p className="mt-1 text-2xl font-bold text-white">{maxWeight} lbs</p>
          </div>
        )}
      </div>

      {/* History */}
      <div className="mt-8">
        <h2 className="text-lg font-semibold text-white">History</h2>
        {history.length > 0 ? (
          <div className="mt-4 divide-y divide-gray-800 rounded-xl border border-gray-800 bg-gray-900">
            {history.map((h) => (
              <Link
                key={h.workout.id}
                href={`/workouts/${h.workout.id}`}
                className="flex items-center justify-between p-4 transition-colors hover:bg-gray-800/50"
              >
                <div>
                  <p className="font-medium text-white">{h.workout.name}</p>
                  <p className="text-sm text-gray-500">
                    {new Date(h.workout.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                </div>
                <div className="flex gap-4 text-sm text-gray-400">
                  {h.entry.sets && <span>{h.entry.sets} sets</span>}
                  {h.entry.reps && <span>{h.entry.reps} reps</span>}
                  {h.entry.weight && <span>{h.entry.weight} lbs</span>}
                  {h.entry.duration && <span>{h.entry.duration} min</span>}
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="mt-4 text-gray-500">
            No history yet. Log a workout with this exercise!
          </p>
        )}
      </div>
    </div>
  );
}
