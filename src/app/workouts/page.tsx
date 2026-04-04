"use client";

import { useWorkouts } from "@/context/WorkoutContext";
import WorkoutCard from "@/components/WorkoutCard";
import PageBackground from "@/components/PageBackground";
import Link from "next/link";

export default function WorkoutsPage() {
  const { workouts } = useWorkouts();

  const sorted = [...workouts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div>
      <PageBackground src="/bg/workouts.jpg" />
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Workouts</h1>
          <p className="mt-1 text-gray-400">{workouts.length} workouts logged</p>
        </div>
        <Link
          href="/workouts/new"
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-500"
        >
          + Log Workout
        </Link>
      </div>

      <div className="mt-8 grid gap-3">
        {sorted.length > 0 ? (
          sorted.map((w) => <WorkoutCard key={w.id} workout={w} />)
        ) : (
          <div className="card-glass rounded-xl border border-white/5 p-12 text-center">
            <p className="text-gray-500">No workouts yet.</p>
            <Link
              href="/workouts/new"
              className="mt-4 inline-block rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500"
            >
              Log your first workout
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
