"use client";

import { useState } from "react";
import { exercises } from "@/lib/seedData";
import ExerciseCard from "@/components/ExerciseCard";
import CategoryFilter from "@/components/CategoryFilter";
import PageBackground from "@/components/PageBackground";

export default function ExercisesPage() {
  const [category, setCategory] = useState("All");

  const filtered =
    category === "All"
      ? exercises
      : exercises.filter((ex) => ex.category === category);

  return (
    <div>
      <PageBackground src="/bg/exercises.jpg" />
      <h1 className="text-3xl font-bold text-white">Exercise Library</h1>
      <p className="mt-1 text-gray-400">{exercises.length} exercises available</p>

      <div className="mt-6">
        <CategoryFilter selected={category} onChange={setCategory} />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((ex) => (
          <ExerciseCard key={ex.slug} exercise={ex} />
        ))}
      </div>
    </div>
  );
}
