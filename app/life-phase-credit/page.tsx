import type { Metadata } from "next";
import Link from "next/link";
import {
  AdjustmentsHorizontalIcon,
  ArrowLeftIcon,
  BanknotesIcon,
  BuildingOffice2Icon,
  ChartBarIcon,
  GlobeAmericasIcon,
  ShieldCheckIcon,
  SparklesIcon,
} from "@heroicons/react/24/outline";

export const metadata: Metadata = {
  title: "LifePhase Credit | QuantumBank",
  description:
    "LifePhase Credit from QuantumBank evolves as you do, blending adaptive credit lines, smart insights, and concierge support to empower every milestone.",
};

const phases = [
  {
    title: "Launchpad",
    subtitle: "First roles, first homes",
    description:
      "Streamlined approvals for early-career professionals with rent reporting boosts, tuition flexibility, and relocation perks.",
    icon: SparklesIcon,
    highlights: ["0% intro balance transfers", "Rent-positive credit scoring", "Employer payroll sync"],
  },
  {
    title: "Momentum",
    subtitle: "Growing families, growing ventures",
    description:
      "Adaptive credit that scales with multi-earner households, side hustles, and expanding lifestyles—without friction.",
    icon: BanknotesIcon,
    highlights: ["Dynamic limits for shared goals", "Smart childcare & education financing", "Multi-owner controls"],
  },
  {
    title: "Legacy",
    subtitle: "Peak influence, global ambitions",
    description:
      "Preferred rates, cross-border liquidity, and tailored concierge planning for entrepreneurs and executives.",
    icon: GlobeAmericasIcon,
    highlights: ["Global FX optimization", "Portfolio-aware repayment", "24/7 executive concierge"],
  },
];

const features = [
  {
    title: "Context-aware limits",
    description:
      "LifePhase senses your upcoming milestones—weddings, new hires, sabbaticals—and pre-adjusts credit access with transparent notifications.",
    icon: AdjustmentsHorizontalIcon,
  },
  {
    title: "Scenario intelligence",
    description:
      "Simulate purchases, leasing decisions, or mergers with instant cash flow projections and guiding insights.",
    icon: ChartBarIcon,
  },
  {
    title: "Protective layers",
    description:
      "Quantum-grade security, biometric approvals, and proactive anomaly detection shield every transaction.",
    icon: ShieldCheckIcon,
  },
];

const conciergeHighlights = [
  "Dedicated credit concierge team on tap in 180+ countries.",
  "Negotiated partner perks on travel, lifestyle, and business services.",
  "Integrated legal and tax advisory referrals with encrypted document rooms.",
];

export default function LifePhaseCreditPage() {
  return (
    <main className="relative">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(109,130,255,0.32),_transparent_60%)]" />
      <div className="absolute inset-0 -z-20 bg-gradient-mesh opacity-60" />

      <div className="mx-auto flex max-w-6xl flex-col gap-24 px-6 pb-24 pt-16 lg:px-10">
        <header className="relative overflow-hidden rounded-[40px] border border-white/10 bg-white/5 px-8 py-16 shadow-beam backdrop-blur-xl lg:px-16">
          <div className="absolute -left-32 top-10 h-72 w-72 rounded-full bg-primary-500/35 blur-3xl" />
          <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-accent-500/25 blur-3xl" />

          <div className="relative space-y-10">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 transition hover:text-white"
            >
              <ArrowLeftIcon className="h-4 w-4" /> Back to QuantumBank
            </Link>
            <div className="space-y-6">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.45em] text-accent-200/80">
                LifePhase Credit
              </p>
              <h1 className="text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
                Credit that anticipates your next move.
              </h1>
              <p className="max-w-2xl text-lg text-white/75">
                From first apartments to global ventures, LifePhase Credit adapts to your ambitions. Quantum analytics,
                empathetic advisors, and seamless experiences keep funding aligned with every milestone.
              </p>
            </div>
            <div className="grid gap-6 text-sm sm:grid-cols-3">
              <div className="rounded-3xl border border-white/10 bg-white/10 p-6">
                <p className="text-3xl font-semibold text-white">$160B</p>
                <p className="mt-2 text-white/65">Assets financed through LifePhase Credit worldwide.</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/10 p-6">
                <p className="text-3xl font-semibold text-white">94%</p>
                <p className="mt-2 text-white/65">Approval satisfaction across new and expanding members.</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/10 p-6">
                <p className="text-3xl font-semibold text-white">18 hr</p>
                <p className="mt-2 text-white/65">Average time from request to funded bespoke credit plan.</p>
              </div>
            </div>
          </div>
        </header>

        <section className="space-y-12">
          <div className="space-y-4 text-center">
            <p className="section-eyebrow">Adaptive phases</p>
            <h2 className="section-title">Tailored credit paths that evolve with you</h2>
            <p className="section-description mx-auto">
              Select the phase that mirrors your current chapter. Your concierge and AI copilot keep adjustments seamless as your
              priorities shift.
            </p>
          </div>
          <div className="grid gap-8 lg:grid-cols-3">
            {phases.map((phase) => (
              <article key={phase.title} className="glass flex h-full flex-col gap-6 rounded-3xl border border-white/10 p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-white">
                  <phase.icon className="h-6 w-6" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-semibold text-white">{phase.title}</h3>
                  <p className="text-sm uppercase tracking-[0.3em] text-accent-100/80">{phase.subtitle}</p>
                </div>
                <p className="text-sm text-white/70">{phase.description}</p>
                <ul className="space-y-3 text-sm text-white/70">
                  {phase.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2">
                      <span className="mt-0.5 h-2 w-2 rounded-full bg-accent-300" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="grid gap-12 overflow-hidden rounded-[36px] border border-white/10 bg-white/5 p-10 shadow-beam lg:grid-cols-[1.05fr,0.95fr]">
          <div className="space-y-6">
            <p className="section-eyebrow">Limitless possibilities</p>
            <h2 className="text-3xl font-semibold text-white md:text-4xl">
              Experience responsive credit with human-centered controls.
            </h2>
            <p className="text-base text-white/75">
              LifePhase learns from verified income streams, professional milestones, and spending patterns to surface the right
              credit mix—lines, cards, and leasing options—without guesswork.
            </p>
            <ul className="space-y-4 text-sm text-white/70">
              <li className="flex items-start gap-3">
                <div className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-accent-300">
                  <ChartBarIcon className="h-4 w-4" />
                </div>
                <span>Intuitive dashboards visualize repayments, utilization, and opportunity scores in real time.</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-accent-300">
                  <BuildingOffice2Icon className="h-4 w-4" />
                </div>
                <span>Integrates with leasing for vehicles, workspace, and equipment to bundle payments seamlessly.</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-accent-300">
                  <SparklesIcon className="h-4 w-4" />
                </div>
                <span>Milestone celebrations deliver rewards, rate dips, and travel upgrades when you hit goals.</span>
              </li>
            </ul>
            <div className="flex flex-wrap gap-4 text-xs uppercase tracking-[0.4em] text-white/50">
              <span>Portfolio aware</span>
              <span>Multi-currency</span>
              <span>Instant top-ups</span>
            </div>
          </div>
          <div className="glass relative flex flex-col gap-6 rounded-[28px] border border-white/10 p-8">
            <div className="absolute -top-16 right-6 h-44 w-44 rounded-full bg-primary-400/30 blur-3xl" />
            <div className="absolute -bottom-16 left-4 h-52 w-52 rounded-full bg-accent-400/25 blur-3xl" />
            <div className="relative space-y-5">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.4em] text-white/60">
                <span>LifePhase timeline</span>
                <SparklesIcon className="h-5 w-5" />
              </div>
              <div className="space-y-4 rounded-3xl border border-white/10 bg-white/5 p-5">
                <div className="flex items-center justify-between text-sm text-white/80">
                  <span>Current phase</span>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-accent-300">Momentum</span>
                </div>
                <p className="text-2xl font-semibold text-white">$68,500 active limit</p>
                <p className="text-xs text-white/60">Blended rate: 4.2% • Next review in 12 days</p>
              </div>
              <div className="space-y-3 text-sm text-white/70">
                <div className="flex items-center justify-between">
                  <span>Utilization balance</span>
                  <span>42%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Upcoming milestone</span>
                  <span>Series A close</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Suggested action</span>
                  <span className="text-accent-300">Lock rate window</span>
                </div>
              </div>
              <button className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary-500 to-accent-400 px-6 py-3 text-sm font-semibold text-white shadow-glass transition">
                Request adjustment
                <AdjustmentsHorizontalIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>

        <section className="space-y-12">
          <div className="space-y-5 text-center">
            <p className="section-eyebrow">Concierge advantage</p>
            <h2 className="section-title">Strategists who understand your entire portfolio</h2>
            <p className="section-description mx-auto">
              Work with QuantumBank specialists who coordinate credit strategy with tax, legal, and lifestyle planning
              for uncompromised momentum.
            </p>
          </div>
          <div className="glass grid gap-6 rounded-[36px] border border-white/10 p-10 text-left lg:grid-cols-[0.8fr,1.2fr]">
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-white">LifePhase Concierge</h3>
              <p className="text-sm text-white/70">
                Schedule a strategy session with advisors who analyze your goals, model scenarios, and deliver curated
                recommendations. Collaborate in secure rooms with your existing partners or our vetted network.
              </p>
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary-500 via-primary-400 to-accent-500 px-6 py-3 text-sm font-semibold text-white shadow-glass transition"
              >
                Meet the concierge
                <ShieldCheckIcon className="h-4 w-4" />
              </Link>
            </div>
            <ul className="space-y-4 text-sm text-white/70">
              {conciergeHighlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <div className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-accent-300">
                    <GlobeAmericasIcon className="h-4 w-4" />
                  </div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="rounded-[36px] border border-white/10 bg-white/5 p-10 text-center shadow-beam">
          <h2 className="text-3xl font-semibold text-white md:text-4xl">Ready for LifePhase Credit?</h2>
          <p className="mt-4 text-base text-white/75">
            Activate tailored credit lines in minutes. Transition from your existing issuance or start fresh with our
            guided onboarding and quantum-secure verification.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary-500 via-primary-400 to-accent-500 px-6 py-3 text-sm font-semibold text-white shadow-glass transition"
            >
              Apply now
              <BanknotesIcon className="h-4 w-4" />
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-6 py-3 text-sm font-semibold text-white/80 transition hover:border-white/30 hover:text-white"
            >
              Explore plans
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
