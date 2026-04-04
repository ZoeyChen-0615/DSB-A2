import { test, expect } from "@playwright/test";

test("Log Workout form adds a new workout", async ({ page }) => {
  // 1. Go to the Log Workout page
  await page.goto("/workouts/new");
  await expect(page.locator("h1")).toHaveText("Log Workout");

  // 2. Fill out the form
  await page.fill('input[placeholder="e.g. Morning Push Day"]', "Test Workout");
  await page.fill('input[placeholder="45"]', "30");
  await page.fill('input[placeholder="How did it feel?"]', "Felt great!");

  // 3. Select an exercise (first entry is pre-filled, change it)
  await page.locator("select").first().selectOption("squat");

  // 4. Fill in sets and reps
  await page.fill('input[placeholder="Sets"]', "3");
  await page.fill('input[placeholder="Reps"]', "10");
  await page.fill('input[placeholder="Weight"]', "185");

  // 5. Submit the form
  await page.click('button[type="submit"]');

  // 6. Should redirect to /workouts and show the new workout
  await expect(page).toHaveURL("/workouts");
  await expect(page.locator("text=Test Workout")).toBeVisible();
});
