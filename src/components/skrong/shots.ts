import type { Device, ScreenSize } from "@/components/showcase/DeviceFrame";
import type { Shot } from "@/components/showcase/ShotTour";

// Screenshot sizes from the simulator exports in public/skrong/<device>/.
export const skrongScreens: Record<Device, ScreenSize> = {
  iphone: { width: 1206, height: 2622 },
  ipad: { width: 2048, height: 2732 },
  duo: { width: 1398, height: 2034 },
};

export function skrongShotSrc(device: Device, shot: string) {
  return `/skrong/${device}/${shot}.png`;
}

export const skrongShots: Shot[] = [
  {
    id: "active-workout",
    eyebrow: "Gym workouts",
    title: "Log every set as you lift",
    body: "Check off sets as you go, with last session’s weight right beside each one. Rate how hard each set felt, and a rest timer counts down before the next.",
    points: ["Previous weights and reps for every set", "Effort rating per set", "Skip a rest or repeat a set in one tap"],
  },
  {
    id: "hiit",
    eyebrow: "Interval timers",
    title: "A timer you can read from across the room",
    body: "HIIT, Tabata, circuit, and round timers with a huge countdown and color-coded intervals. Skrong speaks each interval’s name, so you never have to look.",
    points: ["Elapsed, interval, and remaining at a glance", "Spoken cues, beeps, or vibration", "Your music keeps playing"],
  },
  {
    id: "programs",
    eyebrow: "Programs",
    title: "Programs that progress for you",
    body: "Run a plan like StrongLifts 5×5 or build your own. Set how long it runs, which workouts it repeats, and how much weight to add each session.",
    points: ["Weekly schedule of workouts", "Progression rules per exercise", "Repeats until the program ends"],
  },
  {
    id: "exercises",
    eyebrow: "Exercise library",
    title: "Find the right exercise fast",
    body: "Search the library or filter by muscle group and equipment, with an illustration for each exercise. Can’t find yours? Create it.",
    points: ["Filter by muscle and equipment", "Illustrated exercises", "Add your own custom exercises"],
  },
  {
    id: "supersets",
    eyebrow: "Supersets",
    title: "Mix lifting and intervals in one superset",
    body: "Pair weighted sets with timed holds and intervals, then set the rounds and rests between them. Skrong walks you through every round.",
    points: ["Reps, weights, and timed intervals together", "Rounds with rest between exercises", "Reorder anything mid-workout"],
  },
  {
    id: "export",
    eyebrow: "Export",
    title: "Take your workouts anywhere",
    body: "Export any workout as plain text and copy or share it with a coach, a friend, or your notes. Paste text back in and Skrong turns it into a template on device.",
    points: ["Readable plain-text export", "Copy or share in one tap", "Import from text on supported devices"],
  },
];
