# FitLog — Workout Tracker

A multi-page Next.js workout tracking app built for the Design, Build, Ship course (Assignment 2).

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **State**: React Context (client-side only, resets on refresh)
- **Deployment**: Vercel-ready

## Pages

| Route | Description |
|---|---|
| `/` | Dashboard — stats overview (total workouts, minutes, streak) and recent workouts |
| `/workouts` | Workouts list — all logged workouts sorted by date |
| `/workouts/new` | Log Workout — form to add a new workout with exercises |
| `/workouts/[id]` | Workout detail — dynamic route showing a single workout and its exercises |
| `/exercises` | Exercise library — browsable list with category filter |
| `/exercises/[slug]` | Exercise detail — dynamic route showing history and stats for one exercise |

## Data Model

### Exercise
- `slug` — URL-friendly identifier (e.g. "bench-press")
- `name` — Display name
- `category` — One of: Chest, Back, Legs, Arms, Shoulders, Core, Cardio

### Workout
- `id` — Unique identifier
- `name` — Workout title (e.g. "Morning Push Day")
- `date` — ISO date string
- `duration` — Total minutes
- `entries` — Array of WorkoutEntry
- `notes` — Optional notes

### WorkoutEntry
- `exerciseSlug` — References an Exercise
- `sets`, `reps`, `weight`, `duration`, `notes` — All optional

## Project Structure

```
src/
  app/                  — Next.js App Router pages
    layout.tsx          — Root layout with Navbar + WorkoutProvider
    page.tsx            — Dashboard
    workouts/           — Workout pages
    exercises/          — Exercise pages
  components/           — Reusable UI components
    Navbar.tsx
    StatCard.tsx
    WorkoutCard.tsx
    ExerciseCard.tsx
    CategoryFilter.tsx
  context/
    WorkoutContext.tsx   — React Context with state + addWorkout
  lib/
    types.ts            — TypeScript type definitions
    seedData.ts         — Exercise list + sample workouts
```

## Development

```bash
npm run dev    # Start dev server
npm run build  # Production build
npm run lint   # Run ESLint
```

## Design

Dark + minimal theme with gray-950 background, gray-900 cards, blue-500/600 accent, clean typography (Geist font).
