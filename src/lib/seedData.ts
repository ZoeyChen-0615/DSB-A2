import { Exercise, Workout } from "./types";

export const exercises: Exercise[] = [
  // Chest
  { slug: "bench-press", name: "Bench Press", category: "Chest" },
  { slug: "push-ups", name: "Push-Ups", category: "Chest" },
  { slug: "dumbbell-fly", name: "Dumbbell Fly", category: "Chest" },
  // Back
  { slug: "pull-ups", name: "Pull-Ups", category: "Back" },
  { slug: "barbell-row", name: "Barbell Row", category: "Back" },
  { slug: "lat-pulldown", name: "Lat Pulldown", category: "Back" },
  // Legs
  { slug: "squat", name: "Squat", category: "Legs" },
  { slug: "deadlift", name: "Deadlift", category: "Legs" },
  { slug: "lunges", name: "Lunges", category: "Legs" },
  { slug: "leg-press", name: "Leg Press", category: "Legs" },
  // Arms
  { slug: "bicep-curl", name: "Bicep Curl", category: "Arms" },
  { slug: "tricep-dip", name: "Tricep Dip", category: "Arms" },
  { slug: "hammer-curl", name: "Hammer Curl", category: "Arms" },
  // Shoulders
  { slug: "overhead-press", name: "Overhead Press", category: "Shoulders" },
  { slug: "lateral-raise", name: "Lateral Raise", category: "Shoulders" },
  // Core
  { slug: "plank", name: "Plank", category: "Core" },
  { slug: "crunches", name: "Crunches", category: "Core" },
  { slug: "russian-twist", name: "Russian Twist", category: "Core" },
  // Cardio
  { slug: "running", name: "Running", category: "Cardio" },
  { slug: "cycling", name: "Cycling", category: "Cardio" },
  { slug: "jump-rope", name: "Jump Rope", category: "Cardio" },
];

export const sampleWorkouts: Workout[] = [
  // --- This week (Mar 30 – Apr 3) ---
  {
    id: "1",
    name: "Morning Push Day",
    date: "2026-04-01",
    duration: 55,
    entries: [
      { exerciseSlug: "bench-press", sets: 4, reps: 10, weight: 135 },
      { exerciseSlug: "overhead-press", sets: 3, reps: 10, weight: 85 },
      { exerciseSlug: "dumbbell-fly", sets: 3, reps: 12, weight: 30 },
      { exerciseSlug: "tricep-dip", sets: 3, reps: 15 },
    ],
  },
  {
    id: "2",
    name: "Leg Day",
    date: "2026-04-02",
    duration: 60,
    entries: [
      { exerciseSlug: "squat", sets: 5, reps: 5, weight: 185 },
      { exerciseSlug: "deadlift", sets: 3, reps: 8, weight: 225 },
      { exerciseSlug: "lunges", sets: 3, reps: 12, weight: 40 },
      { exerciseSlug: "leg-press", sets: 3, reps: 15, weight: 270 },
    ],
  },
  {
    id: "3",
    name: "Cardio & Core",
    date: "2026-04-03",
    duration: 40,
    entries: [
      { exerciseSlug: "running", duration: 20, notes: "Easy pace" },
      { exerciseSlug: "plank", sets: 3, duration: 1, notes: "1 min each" },
      { exerciseSlug: "russian-twist", sets: 3, reps: 20, weight: 15 },
      { exerciseSlug: "crunches", sets: 3, reps: 25 },
    ],
  },
  {
    id: "4",
    name: "Pull Day",
    date: "2026-03-31",
    duration: 50,
    entries: [
      { exerciseSlug: "pull-ups", sets: 4, reps: 8 },
      { exerciseSlug: "barbell-row", sets: 4, reps: 10, weight: 135 },
      { exerciseSlug: "lat-pulldown", sets: 3, reps: 12, weight: 110 },
      { exerciseSlug: "bicep-curl", sets: 3, reps: 12, weight: 30 },
    ],
  },
  // --- Previous week (Mar 23 – Mar 29) ---
  {
    id: "5",
    name: "Upper Body Strength",
    date: "2026-03-24",
    duration: 65,
    entries: [
      { exerciseSlug: "bench-press", sets: 5, reps: 5, weight: 155 },
      { exerciseSlug: "overhead-press", sets: 4, reps: 8, weight: 95 },
      { exerciseSlug: "pull-ups", sets: 4, reps: 10 },
      { exerciseSlug: "lateral-raise", sets: 3, reps: 15, weight: 20 },
    ],
  },
  {
    id: "6",
    name: "Leg Hypertrophy",
    date: "2026-03-25",
    duration: 50,
    entries: [
      { exerciseSlug: "squat", sets: 4, reps: 12, weight: 155 },
      { exerciseSlug: "leg-press", sets: 4, reps: 15, weight: 300 },
      { exerciseSlug: "lunges", sets: 3, reps: 12, weight: 35 },
    ],
  },
  {
    id: "7",
    name: "HIIT Cardio",
    date: "2026-03-27",
    duration: 30,
    entries: [
      { exerciseSlug: "jump-rope", duration: 10, notes: "30s on / 30s off" },
      { exerciseSlug: "cycling", duration: 15, notes: "Intervals" },
      { exerciseSlug: "plank", sets: 3, duration: 1 },
    ],
  },
  {
    id: "8",
    name: "Arms & Shoulders",
    date: "2026-03-29",
    duration: 45,
    entries: [
      { exerciseSlug: "bicep-curl", sets: 4, reps: 10, weight: 35 },
      { exerciseSlug: "hammer-curl", sets: 3, reps: 12, weight: 30 },
      { exerciseSlug: "tricep-dip", sets: 4, reps: 12 },
      { exerciseSlug: "lateral-raise", sets: 3, reps: 15, weight: 20 },
      { exerciseSlug: "overhead-press", sets: 3, reps: 10, weight: 85 },
    ],
  },
  // --- Two weeks ago (Mar 16 – Mar 22) ---
  {
    id: "9",
    name: "Full Body Friday",
    date: "2026-03-20",
    duration: 70,
    entries: [
      { exerciseSlug: "squat", sets: 4, reps: 8, weight: 175 },
      { exerciseSlug: "bench-press", sets: 4, reps: 8, weight: 145 },
      { exerciseSlug: "barbell-row", sets: 4, reps: 10, weight: 125 },
      { exerciseSlug: "plank", sets: 3, duration: 1 },
    ],
  },
  {
    id: "10",
    name: "Morning Run",
    date: "2026-03-18",
    duration: 35,
    entries: [
      { exerciseSlug: "running", duration: 30, notes: "5K at moderate pace" },
      { exerciseSlug: "crunches", sets: 3, reps: 20 },
    ],
  },
];
