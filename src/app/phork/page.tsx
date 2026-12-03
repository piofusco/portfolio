import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { phorkScreens, phorkShotSrc as shotSrc, phorkShots } from "@/components/phork/shots";
import { DeviceFrame } from "@/components/showcase/DeviceFrame";
import { ShotTour } from "@/components/showcase/ShotTour";

// Set once Phork is live on the App Store; until then the hero says it's coming soon.
const appStoreUrl: string | undefined = undefined;
const supportEmail = "support@michaelpace.dev";

const description =
  "A tuner that reads every string in one strum, a metronome, voice memos for your ideas, and a theremin you play with your hands. Free, with no account and nothing leaving your device.";

export const metadata: Metadata = {
  title: "Phork — Tuner, Metronome & Voice Memos",
  description,
  openGraph: {
    title: "Phork — Tuner, Metronome & Voice Memos",
    description,
    url: "/phork",
    siteName: "Phork",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

const extras = [
  {
    title: "One sound at a time",
    body: "Start the tuner and the metronome stops. Phork hands the microphone and speaker to whatever you're using.",
  },
  {
    title: "Bass and ukulele too",
    body: "Standard tunings for four-string bass and ukulele sit alongside the guitar tunings.",
  },
  {
    title: "iCloud backups",
    body: "Back up every memo with its audio, and all your settings, to your own iCloud Drive. Restore whenever you need.",
  },
  {
    title: "Six languages",
    body: "English, German, Spanish, French, Japanese, and Brazilian Portuguese.",
  },
  {
    title: "iPhone and iPad",
    body: "Every tool works on both, in portrait or landscape.",
  },
  {
    title: "Recently Deleted",
    body: "Deleted a memo by mistake? It waits 30 days before it's gone for good.",
  },
];

export default function PhorkHome() {
  return (
    <main className="flex-1">
      <section className="relative overflow-hidden bg-stone-950 text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[44rem] bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.45),transparent_65%)]"
        />
        <div className="relative mx-auto flex max-w-6xl flex-col items-center px-4 pt-16 text-center sm:px-6 sm:pt-24">
          <Image
            src="/apps/phork/icon.png"
            alt=""
            width={96}
            height={96}
            preload
            className="rounded-[1.4rem] shadow-xl shadow-indigo-500/30"
          />
          <h1 className="mt-6 text-5xl font-semibold tracking-tight sm:text-7xl">Phork</h1>
          <p className="mt-4 max-w-2xl text-lg text-stone-300 sm:text-xl">
            A tuner, a metronome, and voice memos for every practice session. Plus a theremin you play with your hands.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
            {appStoreUrl ? (
              <a
                href={appStoreUrl}
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-medium text-stone-950 transition hover:bg-stone-200"
              >
                <AppleLogo />
                Download on the App Store
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 font-medium text-stone-200">
                <AppleLogo />
                Coming soon to the App Store
              </span>
            )}
            <a href="#tour" className="px-4 py-3 font-medium text-stone-300 transition hover:text-white">
              Take the tour ↓
            </a>
          </div>
          <p className="mt-3 text-sm text-stone-400">Free. No account. Nothing leaves your device.</p>

          <div className="relative mt-14 aspect-[10/7] w-full max-w-5xl sm:mt-20">
            <DeviceFrame device="ipad" size={phorkScreens.ipad!} className="absolute top-0 left-1/2 w-[52%] -translate-x-1/2">
              <Image src={shotSrc("ipad", "theremin")} alt="Phork's theremin on iPad" fill preload sizes="52vw" className="object-cover" />
            </DeviceFrame>
            <DeviceFrame device="iphone" size={phorkScreens.iphone!} className="absolute bottom-0 left-[8%] z-10 w-[20%]">
              <Image src={shotSrc("iphone", "tuner")} alt="Phork's tuner on iPhone" fill preload sizes="20vw" className="object-cover" />
            </DeviceFrame>
            <DeviceFrame device="iphone" size={phorkScreens.iphone!} className="absolute right-[8%] bottom-0 z-10 w-[20%]">
              <Image src={shotSrc("iphone", "metronome")} alt="Phork's metronome on iPhone" fill preload sizes="20vw" className="object-cover" />
            </DeviceFrame>
          </div>
        </div>
        <div aria-hidden className="h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />
      </section>

      <ShotTour
        subtitle="Everything you reach for when you pick up an instrument, on iPhone and iPad."
        shots={phorkShots}
        screens={phorkScreens}
        shotDir="/phork"
      />

      <section className="border-t border-border bg-card">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="text-center text-3xl font-semibold tracking-tight">And everything else you’d expect</h2>
          <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {extras.map((extra) => (
              <div key={extra.title}>
                <h3 className="font-semibold">{extra.title}</h3>
                <p className="mt-1.5 leading-relaxed text-muted">{extra.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-4 py-20 sm:px-6 md:grid-cols-2">
        <div className="rounded-3xl border border-border bg-card p-8">
          <h2 className="text-2xl font-semibold tracking-tight">Private by design</h2>
          <p className="mt-3 leading-relaxed text-muted">
            The microphone tunes and records; the camera plays the theremin. Neither sends anything anywhere. Your memos
            stay on your device, or in your own iCloud Drive if you back them up. No accounts, no ads, no analytics, no
            tracking.
          </p>
        </div>
        <div className="rounded-3xl border border-border bg-card p-8">
          <h2 className="text-2xl font-semibold tracking-tight">Free, all of it</h2>
          <p className="mt-3 leading-relaxed text-muted">
            Phork is free to download, with every feature included. No in-app purchases and no subscription.
          </p>
        </div>
      </section>

      <section id="support" className="border-t border-border">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <h2 className="text-3xl font-semibold tracking-tight">Support</h2>
          <p className="mt-3 max-w-xl leading-relaxed text-muted">
            Found a bug, have a question, or have an idea for Phork? Get in touch.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <SupportLink href={`mailto:${supportEmail}`} title="Email support" body={supportEmail} />
            <SupportLink href="/phork/privacy" title="Privacy Policy" body="What Phork stores and where." />
            <SupportLink href="/phork/terms" title="Terms and Conditions" body="The rules for using Phork." />
          </div>
        </div>
      </section>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-muted sm:flex-row sm:justify-between sm:px-6">
          <p>© Americo LLC</p>
          <p>
            Made in Denver by <Link href="/" className="hover:text-foreground">Michael Pace</Link>
          </p>
        </div>
      </footer>
    </main>
  );
}

function SupportLink({ href, title, body }: { href: string; title: string; body: string }) {
  return (
    <a
      href={href}
      className="group rounded-2xl border border-border bg-card p-6 transition hover:border-accent"
    >
      <h3 className="font-semibold group-hover:text-accent">{title} →</h3>
      <p className="mt-1 text-muted">{body}</p>
    </a>
  );
}

function AppleLogo() {
  return (
    <svg viewBox="0 0 384 512" aria-hidden className="h-5 w-5 fill-current">
      <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
    </svg>
  );
}
