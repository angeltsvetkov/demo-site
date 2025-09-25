import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeftIcon,
  ChatBubbleBottomCenterTextIcon,
  ClockIcon,
  HeartIcon,
  HomeModernIcon,
  LifebuoyIcon,
  PresentationChartBarIcon,
  ShieldCheckIcon,
  SparklesIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";

export const metadata: Metadata = {
  title: "ElderCare Suite | QuantumBank",
  description:
    "QuantumBank's ElderCare Suite delivers secure guardianship, health billing harmony, and always-on concierge care for seniors and their families.",
};

const carePillars = [
  {
    title: "Collaborative guardianship",
    description:
      "Invite family, medical advocates, and legal partners into shared vaults with tailored permissions and instant oversight.",
    icon: UserGroupIcon,
    highlights: [
      "Granular approval flows",
      "Secure document vaults",
      "Video notarization access",
    ],
  },
  {
    title: "Health billing intelligence",
    description:
      "Sync insurance portals, care facilities, and telehealth subscriptions with automated reconciliation and alerts.",
    icon: HeartIcon,
    highlights: [
      "Adaptive reimbursement tracking",
      "Medical fraud sentinel",
      "Care provider analytics",
    ],
  },
  {
    title: "Lifestyle continuity",
    description:
      "Coordinate travel, adaptive housing, and in-home services with concierge teams who know every preference.",
    icon: HomeModernIcon,
    highlights: [
      "Accessible travel blueprints",
      "Smart home leasing",
      "Family celebration planning",
    ],
  },
];

const wellnessFeatures = [
  {
    title: "Quantum safeguards",
    description:
      "Post-quantum encryption, behavioral biometrics, and Lifeline monitoring keep identity and funds protected around the clock.",
    icon: ShieldCheckIcon,
  },
  {
    title: "Companion communication",
    description:
      "Text, voice, or video-chat with concierge specialists and loved ones inside secure channels with instant translation.",
    icon: ChatBubbleBottomCenterTextIcon,
  },
  {
    title: "Insightful reporting",
    description:
      "Weekly wellness digests blend financial, medical, and lifestyle data into clear storyboards for caregivers.",
    icon: PresentationChartBarIcon,
  },
];

const conciergeHighlights = [
  "Human-led concierge teams in 120 cities with gerontology training.",
  "Proactive appointment scheduling, transport, and overnight monitoring.",
  "Curated experiences that honor traditions and celebrate milestones.",
];

export default function ElderCareSuitePage() {
  return (
    <main className="relative">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(52,211,153,0.28),_transparent_60%)]" />
      <div className="absolute inset-0 -z-20 bg-gradient-mesh opacity-60" />

      <div className="mx-auto flex max-w-6xl flex-col gap-24 px-6 pb-24 pt-16 lg:px-10">
        <header className="relative overflow-hidden rounded-[40px] border border-white/10 bg-white/5 px-8 py-16 shadow-beam backdrop-blur-xl lg:px-16">
          <div className="absolute -left-28 top-10 h-72 w-72 rounded-full bg-primary-500/30 blur-3xl" />
          <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-accent-500/35 blur-3xl" />

          <div className="relative space-y-10">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 transition hover:text-white"
            >
              <ArrowLeftIcon className="h-4 w-4" /> Back to QuantumBank
            </Link>
            <div className="space-y-6">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.45em] text-accent-200/80">
                ElderCare Suite
              </p>
              <h1 className="text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
                Dignified finance for every wise generation.
              </h1>
              <p className="max-w-2xl text-lg text-white/75">
                The ElderCare Suite harmonizes financial guardianship, medical support, and lifestyle orchestration so seniors
                thrive with autonomy and families stay connected with confidence.
              </p>
            </div>
            <div className="grid gap-6 text-sm sm:grid-cols-3">
              <div className="rounded-3xl border border-white/10 bg-white/10 p-6">
                <p className="text-3xl font-semibold text-white">98%</p>
                <p className="mt-2 text-white/65">Family satisfaction score across concierge-managed care plans.</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/10 p-6">
                <p className="text-3xl font-semibold text-white">42K</p>
                <p className="mt-2 text-white/65">Secure guardianship circles coordinating through QuantumBank.</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/10 p-6">
                <p className="text-3xl font-semibold text-white">24/7</p>
                <p className="mt-2 text-white/65">Round-the-clock concierge and medical liaison availability.</p>
              </div>
            </div>
          </div>
        </header>

        <section className="space-y-12">
          <div className="space-y-4 text-center">
            <p className="section-eyebrow">Holistic guardianship</p>
            <h2 className="section-title">Pillars crafted for elders and their champions</h2>
            <p className="section-description mx-auto">
              Blend secure oversight with meaningful autonomy. Each pillar adapts to unique health needs, family structures,
              and legacy preferences.
            </p>
          </div>
          <div className="grid gap-8 lg:grid-cols-3">
            {carePillars.map((pillar) => (
              <article key={pillar.title} className="glass flex h-full flex-col gap-6 rounded-3xl border border-white/10 p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-white">
                  <pillar.icon className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-semibold text-white">{pillar.title}</h3>
                <p className="text-sm text-white/70">{pillar.description}</p>
                <ul className="space-y-3 text-sm text-white/70">
                  {pillar.highlights.map((highlight) => (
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
            <p className="section-eyebrow">Always-on vigilance</p>
            <h2 className="text-3xl font-semibold text-white md:text-4xl">
              Security, empathy, and calm—woven into every interaction.
            </h2>
            <p className="text-base text-white/75">
              Guardian consoles surface insights in plain language, recommending proactive steps while honoring privacy.
              Biometric handshake protocols confirm every sensitive action with ease.
            </p>
            <ul className="space-y-4 text-sm text-white/70">
              <li className="flex items-start gap-3">
                <div className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-accent-300">
                  <ShieldCheckIcon className="h-4 w-4" />
                </div>
                <span>Adaptive fraud defenses recognize unfamiliar spending, location anomalies, and duplicate invoices instantly.</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-accent-300">
                  <ClockIcon className="h-4 w-4" />
                </div>
                <span>Real-time alerts provide context, suggested actions, and one-tap approvals for guardians anywhere in the world.</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-accent-300">
                  <LifebuoyIcon className="h-4 w-4" />
                </div>
                <span>Emergency modes route funds to approved providers, notify loved ones, and mobilize travel within minutes.</span>
              </li>
            </ul>
            <div className="flex flex-wrap gap-4 text-xs uppercase tracking-[0.4em] text-white/50">
              <span>Biometric approvals</span>
              <span>Sentiment aware</span>
              <span>Emergency ready</span>
            </div>
          </div>
          <div className="glass relative flex flex-col gap-6 rounded-[28px] border border-white/10 p-8">
            <div className="absolute -top-16 right-8 h-44 w-44 rounded-full bg-primary-400/30 blur-3xl" />
            <div className="absolute -bottom-16 left-4 h-52 w-52 rounded-full bg-accent-400/30 blur-3xl" />
            <div className="relative space-y-5">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.4em] text-white/60">
                <span>Guardian console</span>
                <SparklesIcon className="h-5 w-5" />
              </div>
              <div className="space-y-4 rounded-3xl border border-white/10 bg-white/5 p-5">
                <div className="flex items-center justify-between text-sm text-white/80">
                  <span>Circle: Aurora Family</span>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-accent-300">Synced</span>
                </div>
                <p className="text-2xl font-semibold text-white">$18,240 coverage</p>
                <p className="text-xs text-white/60">Care tier: Concierge Signature • Review in 5 days</p>
              </div>
              <div className="space-y-3 text-sm text-white/70">
                <div className="flex items-center justify-between">
                  <span>Health billing queue</span>
                  <span>3 items</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Medication reminders</span>
                  <span className="text-accent-300">All on track</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Upcoming celebrations</span>
                  <span>90th birthday brunch</span>
                </div>
              </div>
              <button className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary-500 to-accent-400 px-6 py-3 text-sm font-semibold text-white shadow-glass transition">
                Activate serenity mode
                <LifebuoyIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>

        <section className="space-y-12">
          <div className="space-y-5 text-center">
            <p className="section-eyebrow">Whole-life concierge</p>
            <h2 className="section-title">Specialists who show up before you even ask</h2>
            <p className="section-description mx-auto">
              Our human-led concierge teams partner with clinicians, estate planners, and loved ones to choreograph every detail
              of senior living.
            </p>
          </div>
          <div className="glass grid gap-6 rounded-[36px] border border-white/10 p-10 text-left lg:grid-cols-[0.8fr,1.2fr]">
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-white">ElderCare Concierge</h3>
              <p className="text-sm text-white/70">
                Craft bespoke care journeys with specialists who understand medical nuance, cultural rituals, and evolving family
                needs. Securely loop in advisors, caregivers, and friends to collaborate in real time.
              </p>
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary-500 via-primary-400 to-accent-500 px-6 py-3 text-sm font-semibold text-white shadow-glass transition"
              >
                Meet your concierge
                <LifebuoyIcon className="h-4 w-4" />
              </Link>
            </div>
            <ul className="space-y-4 text-sm text-white/70">
              {conciergeHighlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <div className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-white/10 text-accent-300">
                    <HeartIcon className="h-4 w-4" />
                  </div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="rounded-[36px] border border-white/10 bg-white/5 p-10 text-center shadow-beam">
          <h2 className="text-3xl font-semibold text-white md:text-4xl">Join the ElderCare Suite</h2>
          <p className="mt-4 text-base text-white/75">
            Transition with guidance in under 20 minutes. Connect existing QuantumBank accounts or launch a new guardianship plan
            with quantum-secure verification.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary-500 via-primary-400 to-accent-500 px-6 py-3 text-sm font-semibold text-white shadow-glass transition"
            >
              Begin onboarding
              <SparklesIcon className="h-4 w-4" />
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-6 py-3 text-sm font-semibold text-white/80 transition hover:border-white/30 hover:text-white"
            >
              Schedule a family consult
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
