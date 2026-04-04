"use client";

import { useWorkouts } from "@/context/WorkoutContext";
import StatCard from "@/components/StatCard";
import WorkoutCard from "@/components/WorkoutCard";
import WeekCalendar from "@/components/WeekCalendar";
import PageBackground from "@/components/PageBackground";
import Link from "next/link";

export default function Dashboard() {
  const { workouts } = useWorkouts();

  const totalMinutes = workouts.reduce((sum, w) => sum + w.duration, 0);
  const totalExercises = workouts.reduce((sum, w) => sum + w.entries.length, 0);

  // Calculate streak (consecutive days with workouts ending today)
  const today = new Date().toISOString().split("T")[0];
  const sortedDates = [...new Set(workouts.map((w) => w.date))].sort().reverse();
  let streak = 0;
  const checkDate = new Date(today);
  for (const date of sortedDates) {
    const expected = checkDate.toISOString().split("T")[0];
    if (date === expected) {
      streak++;
      checkDate.setDate(checkDate.getDate() - 1);
    } else if (date < expected) {
      break;
    }
  }

  // Sort by date descending, cap at 5
  const recentWorkouts = [...workouts]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  return (
    <div>
      <PageBackground src="/bg/dashboard.jpg" />
      <div className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Dashboard</h1>
          <p className="mt-1 text-gray-400">Your fitness overview</p>
        </div>
        <Link
          href="/workouts/new"
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-500"
        >
          + Log Workout
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Total Workouts" value={workouts.length} />
        <StatCard label="Total Minutes" value={totalMinutes} sub={`${totalExercises} exercises logged`} />
        <StatCard label="Day Streak" value={streak} sub={streak > 0 ? "Keep it up!" : "Log a workout today"} />
      </div>

      {/* Week Calendar */}
      <div className="mt-8">
        <WeekCalendar workouts={workouts} />
      </div>

      <div className="mt-10">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-white">Recent Workouts</h2>
          <Link href="/workouts" className="text-sm text-blue-400 hover:text-blue-300">
            View all
          </Link>
        </div>
        <div className="mt-4 grid gap-3">
          {recentWorkouts.length > 0 ? (
            recentWorkouts.map((w) => <WorkoutCard key={w.id} workout={w} />)
          ) : (
            <p className="text-gray-500">No workouts yet. Log your first one!</p>
          )}
        </div>
      </div>
    </div>
  );
}
