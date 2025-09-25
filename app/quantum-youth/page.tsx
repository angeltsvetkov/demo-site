import type { Metadata } from "next";
import Link from "next/link";
import {
  AcademicCapIcon,
  ArrowLeftIcon,
  CheckIcon,
  DevicePhoneMobileIcon,
  RocketLaunchIcon,
  ShieldCheckIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";

export const metadata: Metadata = {
  title: "QuantumYouth | QuantumBank",
  description:
    "QuantumYouth combines playful financial adventures with powerful parental tools to help teens master money with confidence.",
};

const missions = [
  {
    title: "Mission: First Gig",
    description:
      "Teens simulate their first paycheck, split earnings into savings vaults, and unlock career badges.",
    icon: RocketLaunchIcon,
  },
  {
    title: "Mission: Smart Spending",
    description:
      "Interactive quests teach needs vs. wants, carbon-neutral purchases, and how to stretch a budget.",
    icon: SparklesIcon,
  },
  {
    title: "Mission: Build & Give",
    description:
      "Youth philanthropists craft donation plans, earn matching boosts, and follow impact stories.",
    icon: AcademicCapIcon,
  },
];

const guardianship = [
  "Dynamic spend limits that adapt to geofences, categories, and time of day.",
  "Instant notifications and approval controls across mobile, tablet, and wearable devices.",
  "Secure chat channel with Quantum concierges for coaching moments in real time.",
];

const features = [
  {
    title: "Co-managed debit cards",
    description:
      "Metallic NFC cards plus virtual companions with emoji spending insights and travel-safe modes.",
    icon: DevicePhoneMobileIcon,
  },
  {
    title: "Financial stories",
    description:
      "Narrative-driven lessons guided by relatable mentors from robotics clubs to art collectives.",
    icon: AcademicCapIcon,
  },
  {
    title: "Quantum safety net",
    description:
      "Post-quantum encryption, biometric guardianship, and sentiment-aware fraud detection.",
    icon: ShieldCheckIcon,
  },
];

export default function QuantumYouthPage() {
  return (
    <main className="relative">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(66,93,255,0.35),_transparent_60%)]" />
      <div className="absolute inset-0 -z-20 bg-gradient-mesh opacity-60" />

      <div className="mx-auto flex max-w-6xl flex-col gap-24 px-6 pb-24 pt-16 lg:px-10">
        <header className="relative overflow-hidden rounded-[40px] border border-white/10 bg-white/5 px-8 py-16 shadow-beam backdrop-blur-xl lg:px-16">
          <div className="absolute -left-28 top-12 h-64 w-64 rounded-full bg-primary-500/40 blur-3xl" />
          <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-accent-500/30 blur-3xl" />

          <div className="relative space-y-10">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 transition hover:text-white"
            >
              <ArrowLeftIcon className="h-4 w-4" /> Back to QuantumBank
            </Link>
            <div className="space-y-6">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.45em] text-accent-200/80">
                QuantumYouth program
              </p>
              <h1 className="text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
                Where young dreamers build money superpowers.
              </h1>
              <p className="max-w-2xl text-lg text-white/75">
                QuantumYouth fuses gamified adventures, real allowances, and mentorship to help teens master
                saving, spending, and giving. Parents stay in control with adaptive guardrails while teens explore
                the world of finance safely.
              </p>
            </div>
            <div className="grid gap-6 text-sm sm:grid-cols-3">
              <div className="rounded-3xl border border-white/10 bg-white/10 p-6">
                <p className="text-3xl font-semibold text-white">480K+</p>
                <p className="mt-2 text-white/65">Teen innovators onboarded in the last 12 months.</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/10 p-6">
                <p className="text-3xl font-semibold text-white">92%</p>
                <p className="mt-2 text-white/65">Report higher confidence managing personal budgets.</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/10 p-6">
                <p className="text-3xl font-semibold text-white">3.8x</p>
                <p className="mt-2 text-white/65">Average savings growth within the first 6 months.</p>
              </div>
            </div>
          </div>
        </header>

        <section className="space-y-12">
          <div className="space-y-4 text-center">
            <p className="section-eyebrow">Adventure-based learning</p>
            <h2 className="section-title">Missions that feel like play, teach like mentors</h2>
            <p className="section-description mx-auto">
              Cohorts form in the QuantumYouth app where teens craft avatars, join guilds, and choose missions that
              adapt to their goals—college, creative pursuits, or community impact.
            </p>
          </div>
          <div className="grid gap-8 lg:grid-cols-3">
            {missions.map((mission) => (
              <article key={mission.title} className="glass flex h-full flex-col gap-5 rounded-3xl border border-white/10 p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-white">
                  <mission.icon className="h-6 w-6" />
                </div>
                <div className="space-y-3">
                  <h3 className="text-2xl font-semibold text-white">{mission.title}</h3>
                  <p className="text-sm text-white/70">{mission.description}</p>
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-accent-300">
                  Track progress
                  <CheckIcon className="h-4 w-4" />
                </span>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-12 overflow-hidden rounded-[36px] border border-white/10 bg-white/5 p-10 shadow-beam lg:grid-cols-[1.1fr,0.9fr]">
          <div className="space-y-6">
            <p className="section-eyebrow">Intelligent guardianship</p>
            <h2 className="text-3xl font-semibold text-white md:text-4xl">
              Parents guide. Teens explore. Peace of mind stays constant.
            </h2>
            <p className="text-base text-white/75">
              Every QuantumYouth account comes with a guardian console that syncs in real time across family devices.
              Adjust spending limits, freeze cards, reward milestones, and celebrate wins together.
            </p>
            <ul className="space-y-4 text-sm text-white/70">
              {guardianship.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <div className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-accent-300">
                    <CheckIcon className="h-4 w-4" />
                  </div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-4 text-xs uppercase tracking-[0.4em] text-white/50">
              <span>Curfew safe mode</span>
              <span>Real-time insights</span>
              <span>Allowance automation</span>
            </div>
          </div>
          <div className="glass relative flex flex-col gap-6 rounded-[28px] border border-white/10 p-8">
            <div className="absolute -top-16 right-10 h-40 w-40 rounded-full bg-primary-400/30 blur-3xl" />
            <div className="absolute -bottom-16 left-6 h-48 w-48 rounded-full bg-accent-400/25 blur-3xl" />
            <div className="relative space-y-5">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.4em] text-white/60">
                <span>Guardian console</span>
                <DevicePhoneMobileIcon className="h-5 w-5" />
              </div>
              <div className="space-y-4 rounded-3xl border border-white/10 bg-white/5 p-5">
                <div className="flex items-center justify-between text-sm text-white/80">
                  <span>Lia Nova</span>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-accent-300">Level 3</span>
                </div>
                <p className="text-2xl font-semibold text-white">$720 saved</p>
                <p className="text-xs text-white/60">Goal: Robotics camp 2025</p>
              </div>
              <div className="space-y-3 text-sm text-white/70">
                <div className="flex items-center justify-between">
                  <span>Weekly allowance</span>
                  <span>$30</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Learning streak</span>
                  <span>26 days</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Carbon-neutral purchases</span>
                  <span className="text-accent-300">+18%</span>
                </div>
              </div>
              <button className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary-500 to-accent-400 px-6 py-3 text-sm font-semibold text-white shadow-glass transition">
                Celebrate milestone
                <SparklesIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>

        <section className="space-y-12">
          <div className="space-y-5 text-center">
            <p className="section-eyebrow">Designed for real life</p>
            <h2 className="section-title">Features that grow with every milestone</h2>
            <p className="section-description mx-auto">
              From first allowance to college applications, QuantumYouth adapts to support new ambitions while
              keeping financial wellness joyful and secure.
            </p>
          </div>
          <div className="grid gap-8 lg:grid-cols-3">
            {features.map((feature) => (
              <article key={feature.title} className="glass flex h-full flex-col gap-5 rounded-3xl border border-white/10 p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-white">
                  <feature.icon className="h-6 w-6" />
                </div>
                <div className="space-y-3">
                  <h3 className="text-2xl font-semibold text-white">{feature.title}</h3>
                  <p className="text-sm text-white/70">{feature.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-[36px] border border-white/10 bg-white/5 p-10 text-center shadow-beam">
          <h2 className="text-3xl font-semibold text-white md:text-4xl">
            Ready to launch their financial universe?
          </h2>
          <p className="mt-4 text-base text-white/75">
            Activate QuantumYouth in minutes. Link an existing QuantumBank account or start fresh with our guided
            onboarding and family concierge.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary-500 via-primary-400 to-accent-500 px-6 py-3 text-sm font-semibold text-white shadow-glass transition"
            >
              Join QuantumYouth
              <RocketLaunchIcon className="h-4 w-4" />
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-6 py-3 text-sm font-semibold text-white/80 transition hover:border-white/30 hover:text-white"
            >
              Talk to a concierge
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
