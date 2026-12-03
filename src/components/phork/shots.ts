import type { Device, ScreenSize } from "@/components/showcase/DeviceFrame";
import type { Shot } from "@/components/showcase/ShotTour";

// Screenshot sizes from the exports in public/phork/<device>/.
export const phorkScreens: Partial<Record<Device, ScreenSize>> = {
  iphone: { width: 1170, height: 2532 },
  ipad: { width: 1908, height: 2746 },
};

export function phorkShotSrc(device: Device, shot: string) {
  return `/phork/${device}/${shot}.png`;
}

export const phorkShots: Shot[] = [
  {
    id: "tuner",
    eyebrow: "Tuner",
    title: "Tune every string in one strum",
    body: "Strum all six strings and watch each one settle into the green. Or switch to single-note mode and tune one string, or any note, at a time.",
    points: [
      "Guitar standard, Drop D, DADGAD, and Open G, plus bass and ukulele",
      "Shows every string at once while you strum",
      "Set A4 anywhere from 415 to 466 Hz",
    ],
  },
  {
    id: "theremin",
    eyebrow: "Theremin",
    title: "Play a theremin with your hands",
    body: "Hold your hands up to the front camera. One hand sets the pitch, and the other controls volume, vibrato, or brightness, just like the real thing.",
    points: [
      "Slide through every pitch, or snap to a scale in any key",
      "Sine, triangle, or square tone in three ranges",
      "Hand tracking runs on device, and video never leaves it",
    ],
  },
  {
    id: "memos",
    eyebrow: "Voice memos",
    title: "Catch every idea",
    body: "Record a riff the moment it shows up, then sort your takes into folders and favorites. Deleted memos wait in Recently Deleted for 30 days.",
    points: ["One tap to record", "Folders, favorites, and search", "Share any recording"],
  },
  {
    id: "playback",
    eyebrow: "Playback",
    title: "Cleaner playback, any speed",
    body: "Slow a take down to learn it or speed it up to skim it. Skip Silence jumps over pauses, and Enhance Recording cuts rumble and hiss.",
    points: ["Adjustable playback speed", "Skip Silence", "Enhance Recording"],
  },
  {
    id: "recording",
    eyebrow: "Punch-in",
    title: "Fix a take without starting over",
    body: "Flubbed the bridge? Move the playhead there and record over just that part. Everything before it stays exactly as it was.",
    points: ["Record over a memo from the playhead", "Keeps the rest of the take", "Live levels while you record"],
  },
  {
    id: "metronome",
    eyebrow: "Metronome",
    title: "Keep time, from Largo to Presto",
    body: "Tap in a tempo or nudge it one BPM at a time. Phork shows the Italian tempo marking as you go.",
    points: ["20 to 300 BPM", "1 to 12 beats per bar", "Accent the first beat"],
  },
  {
    id: "settings",
    eyebrow: "Settings",
    title: "Private, and a little nostalgic",
    body: "No account, no ads, and no tracking. Back up your memos and settings to your own iCloud Drive. And if you miss it, switch to the Windows 95 look.",
    points: ["Audio and video stay on your device", "iCloud Drive backups", "Phork or Windows 95 appearance"],
  },
];
