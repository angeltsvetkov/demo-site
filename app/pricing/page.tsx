import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckIcon,
  CheckBadgeIcon,
  CreditCardIcon,
  ShieldCheckIcon,
  SparklesIcon,
  UserGroupIcon,
  WalletIcon,
} from "@heroicons/react/24/outline";

export const metadata: Metadata = {
  title: "Pricing | QuantumBank",
  description:
    "Discover QuantumBank pricing across Personal, Elevate, and Quantum Concierge plans with transparent features and concierge-grade support.",
};

const tiers = [
  {
    name: "Personal",
    price: "$0",
    cadence: "per month",
    description:
      "Essential QuantumBank tools for individuals beginning their financial evolution with powerful security baked in.",
    highlight: false,
    cta: "Start for free",
    href: "/",
    features: [
      "Hybrid checking & high-yield vaults",
      "3 virtual cards with biometric lock",
      "Allowance & budgeting journeys",
      "24/5 concierge messaging",
    ],
  },
  {
    name: "Elevate",
    price: "$58",
    cadence: "per month",
    description:
      "Advanced credit, leasing, and family collaboration for growing households and founders scaling momentum.",
    highlight: true,
    cta: "Upgrade to Elevate",
    href: "/",
    features: [
      "LifePhase adaptive credit limits",
      "Unlimited virtual + metal cards",
      "Shared guardian vaults",
      "Priority concierge & travel perks",
    ],
  },
  {
    name: "Quantum Concierge",
    price: "Talk to us",
    cadence: "",
    description:
      "Bespoke orchestration for global families, executives, and ventures requiring high-touch strategy and security.",
    highlight: false,
    cta: "Book a consult",
    href: "/",
    features: [
      "Global concierge team 24/7",
      "Family office collaboration rooms",
      "Custom lending & ESG frameworks",
      "Dedicated quantum security analyst",
    ],
  },
];

const comparison = [
  {
    label: "Adaptive credit lines",
    personal: "LifePhase starter",
    elevate: "Dynamic scaling",
    concierge: "Fully bespoke",
  },
  {
    label: "Virtual cards",
    personal: "3 active",
    elevate: "Unlimited",
    concierge: "Unlimited + delegated",
  },
  {
    label: "Concierge availability",
    personal: "24/5 chat",
    elevate: "24/7 hybrid",
    concierge: "Dedicated pod",
  },
  {
    label: "Wealth planning",
    personal: "Guided modules",
    elevate: "Advisory sessions",
    concierge: "Integrated strategists",
  },
  {
    label: "Security stack",
    personal: "Quantum-resistant core",
    elevate: "+ behavioral biometrics",
    concierge: "+ live threat lab",
  },
];

const faqs = [
  {
    question: "Can I switch plans anytime?",
    answer:
      "Yes. Upgrade or downgrade with a single tap. Your cards, limits, and vaults transition instantly with no downtime.",
  },
  {
    question: "Is the Elevate plan available globally?",
    answer:
      "Elevate operates in 42 countries today. Our concierge will guide onboarding in regions with additional compliance steps.",
  },
  {
    question: "How does pricing work for families or teams?",
    answer:
      "Each plan includes up to 5 members. Add-ons for more collaborators are billed monthly per member with volume considerations.",
  },
];

export default function PricingPage() {
  return (
    <main className="relative">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.32),_transparent_60%)]" />
      <div className="absolute inset-0 -z-20 bg-gradient-mesh opacity-60" />

      <div className="mx-auto flex max-w-6xl flex-col gap-24 px-6 pb-24 pt-16 lg:px-10">
        <header className="relative overflow-hidden rounded-[40px] border border-white/10 bg-white/5 px-8 py-16 shadow-beam backdrop-blur-xl lg:px-16">
          <div className="absolute -left-32 top-12 h-72 w-72 rounded-full bg-primary-500/35 blur-3xl" />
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
                Pricing
              </p>
              <h1 className="text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
                Transparent plans, concierge-grade experience.
              </h1>
              <p className="max-w-2xl text-lg text-white/75">
                Choose the plan that matches your current chapter—upgrade anytime as your ambitions expand. Every plan inherits
                quantum security, real-time insights, and empathetic support.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary-500 via-primary-400 to-accent-500 px-6 py-3 text-sm font-semibold text-white shadow-glass transition"
              >
                Talk to an advisor
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <Link
                href="/quantum-youth"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 px-6 py-3 text-sm font-semibold text-white/80 transition hover:border-white/30 hover:text-white"
              >
                Explore programs
              </Link>
            </div>
          </div>
        </header>

        <section className="space-y-14">
          <div className="space-y-4 text-center">
            <p className="section-eyebrow">Membership tiers</p>
            <h2 className="section-title">Every plan unlocks adaptive credit, concierge care, and insights</h2>
            <p className="section-description mx-auto">
              Start free, scale with Elevate, or design a bespoke experience with Quantum Concierge. No hidden fees, ever.
            </p>
          </div>
          <div className="grid gap-8 lg:grid-cols-3">
            {tiers.map((tier) => (
              <article
                key={tier.name}
                className={`relative flex h-full flex-col gap-6 rounded-3xl border border-white/10 p-8 shadow-beam ${
                  tier.highlight ? "bg-gradient-to-br from-primary-500/30 via-primary-400/20 to-accent-500/20" : "bg-white/5"
                }`}
              >
                {tier.highlight ? (
                  <span className="absolute -top-5 left-8 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-white">
                    <CheckBadgeIcon className="h-4 w-4" /> Popular
                  </span>
                ) : null}
                <div className="space-y-3">
                  <h3 className="text-2xl font-semibold text-white">{tier.name}</h3>
                  <div className="text-4xl font-semibold text-white">
                    {tier.price}
                    {tier.cadence ? (
                      <span className="ml-2 text-base font-normal text-white/60">{tier.cadence}</span>
                    ) : null}
                  </div>
                  <p className="text-sm text-white/70">{tier.description}</p>
                </div>
                <ul className="space-y-3 text-sm text-white/70">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-white/10 text-accent-300">
                        <CheckIcon className="h-5 w-5" />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={tier.href}
                  className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition ${
                    tier.highlight
                      ? "bg-white text-dark"
                      : "border border-white/10 text-white/80 hover:border-white/30 hover:text-white"
                  }`}
                >
                  {tier.cta}
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-12">
          <div className="space-y-4 text-center">
            <p className="section-eyebrow">Compare plans</p>
            <h2 className="section-title">Fine-tune the plan that fits your orbit</h2>
            <p className="section-description mx-auto">
              All plans include quantum security, real-time spending intelligence, and access to global support. Choose the depth of
              concierge and collaboration you need.
            </p>
          </div>
          <div className="overflow-hidden rounded-[32px] border border-white/10 bg-white/5 shadow-beam">
            <div className="grid grid-cols-4 gap-0 border-b border-white/10 bg-white/10 px-6 py-4 text-xs uppercase tracking-[0.3em] text-white/70">
              <span>Capability</span>
              <span className="text-center">Personal</span>
              <span className="text-center">Elevate</span>
              <span className="text-center">Quantum Concierge</span>
            </div>
            <div className="divide-y divide-white/10">
              {comparison.map((row) => (
                <div key={row.label} className="grid grid-cols-4 items-center px-6 py-5 text-sm text-white/75">
                  <span>{row.label}</span>
                  <span className="text-center text-white/60">{row.personal}</span>
                  <span className="text-center text-white">{row.elevate}</span>
                  <span className="text-center text-accent-300">{row.concierge}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-10 rounded-[36px] border border-white/10 bg-white/5 p-10 shadow-beam lg:grid-cols-[0.8fr,1.2fr]">
          <div className="space-y-4">
            <p className="section-eyebrow">Add-on modules</p>
            <h2 className="text-3xl font-semibold text-white md:text-4xl">Customize your QuantumBank universe</h2>
            <p className="text-sm text-white/70">
              Layer specialized capabilities onto any plan and only pay for what your household or venture requires right now.
            </p>
            <div className="flex flex-wrap gap-3 text-xs uppercase tracking-[0.4em] text-white/50">
              <span>Family office</span>
              <span>Carbon ledger</span>
              <span>Enterprise payroll</span>
              <span>Digital asset custody</span>
            </div>
          </div>
          <div className="grid gap-4 text-sm text-white/75">
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/10 p-4">
              <WalletIcon className="h-5 w-5 text-accent-300" />
              <div>
                <p className="font-semibold text-white">WealthStream Automation</p>
                <p>Autopilot investing, tax optimization, and liquidity management across global accounts.</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/10 p-4">
              <CreditCardIcon className="h-5 w-5 text-accent-300" />
              <div>
                <p className="font-semibold text-white">Virtual Fleet</p>
                <p>Spin up card fleets for events, subsidiaries, or projects with advanced approval workflows.</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/10 p-4">
              <UserGroupIcon className="h-5 w-5 text-accent-300" />
              <div>
                <p className="font-semibold text-white">Guardian Amplify</p>
                <p>Expand guardianship circles with professional care coordinators and sentiment-aware alerts.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-12">
          <div className="space-y-4 text-center">
            <p className="section-eyebrow">Frequently asked</p>
            <h2 className="section-title">Answers for curious minds</h2>
            <p className="section-description mx-auto">Need more detail? Our concierge team is available 24/7 to explore edge cases and bespoke needs.</p>
          </div>
          <div className="grid gap-4 text-left text-sm text-white/75">
            {faqs.map((faq) => (
              <details key={faq.question} className="group rounded-2xl border border-white/10 bg-white/5 p-6">
                <summary className="flex cursor-pointer items-center justify-between text-base font-semibold text-white">
                  {faq.question}
                  <span className="ml-4 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-sm text-white/70 transition group-open:bg-white/10">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-sm text-white/70">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="rounded-[36px] border border-white/10 bg-white/5 p-10 text-center shadow-beam">
          <h2 className="text-3xl font-semibold text-white md:text-4xl">Ready to evolve your banking?</h2>
          <p className="mt-4 text-base text-white/75">
            Schedule a personalized walkthrough or activate your plan in minutes. QuantumBank adapts as your world expands.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary-500 via-primary-400 to-accent-500 px-6 py-3 text-sm font-semibold text-white shadow-glass transition"
            >
              Schedule a walkthrough
              <SparklesIcon className="h-4 w-4" />
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-6 py-3 text-sm font-semibold text-white/80 transition hover:border-white/30 hover:text-white"
            >
              Compare all plans
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
