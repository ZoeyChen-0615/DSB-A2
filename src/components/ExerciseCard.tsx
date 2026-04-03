import Link from "next/link";
import { Exercise } from "@/lib/types";

const categoryColors: Record<string, string> = {
  Chest: "bg-red-900/40 text-red-300",
  Back: "bg-amber-900/40 text-amber-300",
  Legs: "bg-green-900/40 text-green-300",
  Arms: "bg-purple-900/40 text-purple-300",
  Shoulders: "bg-blue-900/40 text-blue-300",
  Core: "bg-orange-900/40 text-orange-300",
  Cardio: "bg-teal-900/40 text-teal-300",
};

export default function ExerciseCard({ exercise }: { exercise: Exercise }) {
  return (
    <Link
      href={`/exercises/${exercise.slug}`}
      className="block rounded-xl border border-gray-800 bg-gray-900 p-5 transition-colors hover:border-gray-700"
    >
      <h3 className="font-semibold text-white">{exercise.name}</h3>
      <span
        className={`mt-2 inline-block rounded-md px-2 py-0.5 text-xs font-medium ${
          categoryColors[exercise.category] ?? "bg-gray-800 text-gray-300"
        }`}
      >
        {exercise.category}
      </span>
    </Link>
  );
}
