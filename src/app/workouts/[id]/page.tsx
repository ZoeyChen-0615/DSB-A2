"use client";

import { useWorkouts } from "@/context/WorkoutContext";
import { exercises } from "@/lib/seedData";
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

  return (
    <div>
      <Link href="/workouts" className="text-sm text-gray-400 hover:text-white">
        &larr; Back to workouts
      </Link>

      <div className="mt-4">
        <h1 className="text-3xl font-bold text-white">{workout.name}</h1>
        <p className="mt-1 text-gray-400">
          {new Date(workout.date).toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
          {" · "}
          {workout.duration} min
        </p>
        {workout.notes && <p className="mt-2 text-gray-300">{workout.notes}</p>}
      </div>

      <div className="mt-8">
        <h2 className="text-lg font-semibold text-white">Exercises</h2>
        <div className="mt-4 divide-y divide-gray-800 rounded-xl border border-gray-800 bg-gray-900">
          {workout.entries.map((entry, i) => {
            const exercise = exercises.find((ex) => ex.slug === entry.exerciseSlug);
            return (
              <div key={i} className="flex items-center justify-between p-4">
                <div>
                  <Link
                    href={`/exercises/${entry.exerciseSlug}`}
                    className="font-medium text-white hover:text-blue-400"
                  >
                    {exercise?.name ?? entry.exerciseSlug}
                  </Link>
                  {entry.notes && (
                    <p className="mt-0.5 text-sm text-gray-500">{entry.notes}</p>
                  )}
                </div>
                <div className="flex gap-4 text-sm text-gray-400">
                  {entry.sets && <span>{entry.sets} sets</span>}
                  {entry.reps && <span>{entry.reps} reps</span>}
                  {entry.weight && <span>{entry.weight} lbs</span>}
                  {entry.duration && <span>{entry.duration} min</span>}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
