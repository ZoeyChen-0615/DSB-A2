import Link from "next/link";
import { Workout } from "@/lib/types";
import { exercises } from "@/lib/seedData";

export default function WorkoutCard({ workout }: { workout: Workout }) {
  const exerciseNames = workout.entries
    .map((e) => exercises.find((ex) => ex.slug === e.exerciseSlug)?.name ?? e.exerciseSlug)
    .slice(0, 3);

  return (
    <Link
      href={`/workouts/${workout.id}`}
      className="block rounded-xl border border-gray-800 bg-gray-900 p-5 transition-colors hover:border-gray-700"
    >
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-semibold text-white">{workout.name}</h3>
          <p className="mt-1 text-sm text-gray-400">
            {new Date(workout.date).toLocaleDateString("en-US", {
              weekday: "short",
              month: "short",
              day: "numeric",
            })}
            {" · "}
            {workout.duration} min
          </p>
        </div>
        <span className="rounded-lg bg-gray-800 px-2.5 py-1 text-xs font-medium text-gray-300">
          {workout.entries.length} exercises
        </span>
      </div>
      <p className="mt-3 text-sm text-gray-500">
        {exerciseNames.join(", ")}
        {workout.entries.length > 3 && ` +${workout.entries.length - 3} more`}
      </p>
    </Link>
  );
}
