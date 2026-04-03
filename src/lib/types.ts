export type Exercise = {
  slug: string;
  name: string;
  category: "Chest" | "Back" | "Legs" | "Arms" | "Shoulders" | "Core" | "Cardio";
};

export type WorkoutEntry = {
  exerciseSlug: string;
  sets?: number;
  reps?: number;
  weight?: number;
  duration?: number;
  notes?: string;
};

export type Workout = {
  id: string;
  name: string;
  date: string;
  duration: number;
  entries: WorkoutEntry[];
  notes?: string;
};
