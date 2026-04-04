"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useWorkouts } from "@/context/WorkoutContext";
import { exercises } from "@/lib/seedData";
import { WorkoutEntry } from "@/lib/types";
import PageBackground from "@/components/PageBackground";

function EmptyEntry(): WorkoutEntry {
  return { exerciseSlug: exercises[0].slug };
}

export default function NewWorkoutPage() {
  const router = useRouter();
  const { workouts, addWorkout } = useWorkouts();

  const [name, setName] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [duration, setDuration] = useState("");
  const [notes, setNotes] = useState("");
  const [entries, setEntries] = useState<WorkoutEntry[]>([EmptyEntry()]);

  const updateEntry = (index: number, field: keyof WorkoutEntry, value: string) => {
    setEntries((prev) =>
      prev.map((entry, i) => {
        if (i !== index) return entry;
        if (field === "exerciseSlug" || field === "notes") {
          return { ...entry, [field]: value };
        }
        const num = value === "" ? undefined : Number(value);
        return { ...entry, [field]: num };
      })
    );
  };

  const addEntry = () => setEntries((prev) => [...prev, EmptyEntry()]);

  const removeEntry = (index: number) => {
    if (entries.length <= 1) return;
    setEntries((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !duration) return;

    const workout = {
      id: String(workouts.length + Date.now()),
      name: name.trim(),
      date,
      duration: Number(duration),
      entries,
      notes: notes.trim() || undefined,
    };

    addWorkout(workout);
    router.push("/workouts");
  };

  return (
    <div>
      <PageBackground src="/bg/workouts.jpg" />
      <h1 className="text-3xl font-bold text-white">Log Workout</h1>
      <p className="mt-1 text-gray-400">Record your session</p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-6">
        {/* Workout info */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-300">
              Workout Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Morning Push Day"
              className="mt-1 w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300">Date</label>
            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="mt-1 w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-white focus:border-blue-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-gray-300">
              Duration (min)
            </label>
            <input
              type="number"
              required
              min={1}
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              placeholder="45"
              className="mt-1 w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300">
              Notes (optional)
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="How did it feel?"
              className="mt-1 w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Exercises */}
        <div>
          <h2 className="text-lg font-semibold text-white">Exercises</h2>
          <div className="mt-4 space-y-3">
            {entries.map((entry, i) => (
              <div
                key={i}
                className="card-glass rounded-xl border border-white/5 p-4"
              >
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-6">
                  <div className="col-span-2">
                    <select
                      value={entry.exerciseSlug}
                      onChange={(e) => updateEntry(i, "exerciseSlug", e.target.value)}
                      className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                    >
                      {exercises.map((ex) => (
                        <option key={ex.slug} value={ex.slug}>
                          {ex.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <input
                    type="number"
                    min={0}
                    placeholder="Sets"
                    value={entry.sets ?? ""}
                    onChange={(e) => updateEntry(i, "sets", e.target.value)}
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none"
                  />
                  <input
                    type="number"
                    min={0}
                    placeholder="Reps"
                    value={entry.reps ?? ""}
                    onChange={(e) => updateEntry(i, "reps", e.target.value)}
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none"
                  />
                  <input
                    type="number"
                    min={0}
                    placeholder="Weight"
                    value={entry.weight ?? ""}
                    onChange={(e) => updateEntry(i, "weight", e.target.value)}
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => removeEntry(i)}
                    disabled={entries.length <= 1}
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-red-400 transition-colors hover:bg-red-900/20 disabled:opacity-30"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={addEntry}
            className="mt-3 rounded-lg border border-dashed border-gray-700 px-4 py-2 text-sm text-gray-400 transition-colors hover:border-gray-500 hover:text-white"
          >
            + Add Exercise
          </button>
        </div>

        {/* Submit */}
        <div className="flex gap-3">
          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-500"
          >
            Save Workout
          </button>
          <button
            type="button"
            onClick={() => router.back()}
            className="rounded-lg border border-gray-700 px-6 py-2.5 text-sm text-gray-400 transition-colors hover:text-white"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
