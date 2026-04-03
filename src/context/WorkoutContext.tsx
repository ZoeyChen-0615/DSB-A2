"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { Workout } from "@/lib/types";
import { sampleWorkouts } from "@/lib/seedData";

type WorkoutContextType = {
  workouts: Workout[];
  addWorkout: (workout: Workout) => void;
};

const WorkoutContext = createContext<WorkoutContextType | undefined>(undefined);

export function WorkoutProvider({ children }: { children: ReactNode }) {
  const [workouts, setWorkouts] = useState<Workout[]>(sampleWorkouts);

  const addWorkout = (workout: Workout) => {
    setWorkouts((prev) => [workout, ...prev]);
  };

  return (
    <WorkoutContext.Provider value={{ workouts, addWorkout }}>
      {children}
    </WorkoutContext.Provider>
  );
}

export function useWorkouts() {
  const context = useContext(WorkoutContext);
  if (!context) {
    throw new Error("useWorkouts must be used within a WorkoutProvider");
  }
  return context;
}
