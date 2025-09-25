import Link from "next/link";
import {
  ArrowRightIcon,
  BanknotesIcon,
  ChartBarIcon,
  CheckBadgeIcon,
  DevicePhoneMobileIcon,
  GlobeAltIcon,
  LifebuoyIcon,
  ReceiptRefundIcon,
  ShieldCheckIcon,
  SparklesIcon,
  Squares2X2Icon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
import { CheckIcon } from "@heroicons/react/24/solid";

const navigation = [
  { name: "Personal", href: "#personal" },
  { name: "Business", href: "#business" },
  { name: "Cards", href: "#cards" },
  { name: "Advisory", href: "#advisory" },
  { name: "Pricing", href: "/pricing" },
  { name: "Support", href: "#support" },
];

const stats = [
  {
    label: "Customers worldwide",
    value: "18M+",
  },
  {
    label: "Assets under care",
    value: "$420B",
  },
  {
    label: "Uptime this year",
    value: "99.998%",
  },
];

const productHighlights = [
  {
    title: "QuantumYouth",
    description:
      "Interactive savings journeys, gamified financial literacy, and co-managed debit cards built for teens.",
    icon: SparklesIcon,
    href: "/quantum-youth",
  },
  {
    title: "LifePhase Credit",
    description:
      "Adaptive credit lines that evolve with milestones—from first jobs to expanding families and beyond.",
    icon: ChartBarIcon,
    href: "/life-phase-credit",
  },
  {
    title: "ElderCare Suite",
    description:
      "Secure guardianship tools, health billing integrations, and 24/7 concierge support for seniors.",
    icon: LifebuoyIcon,
    href: "/eldercare-suite",
  },
];

const cardFeatures = [
  {
    type: "Quantum Glass Visa",
    bullets: [
      "Self-healing carbon fiber with dynamic e-ink display",
      "Personal spending limits per category & location",
      "Private lounge access in 180+ cities",
    ],
  },
  {
    type: "Horizon Virtual Card",
    bullets: [
      "Spin up disposable cards in under 2 seconds",
      "Biometric authorization and device pairing",
      "Subscription radar with autonomous cancellation",
    ],
  },
];

const journeys = [
  {
    title: "Young Dreamers",
    age: "Ages 8–17",
    description:
      "Parents co-create savings plans, missions unlock rewards, and first debit cards arrive with built-in guardrails.",
    highlights: ["Allowance automation", "Goal-based vaults", "Interactive lessons"],
  },
  {
    title: "Momentum Builders",
    age: "Ages 18–34",
    description:
      "Credit that scales with you, rent reporting, instant payroll access, and first-home planning in one dashboard.",
    highlights: ["Career-linked credit", "0% transfer windows", "Deposit multipliers"],
  },
  {
    title: "Legacy Architects",
    age: "Ages 35–54",
    description:
      "Investment intelligence, flexible leasing for vehicles & tech, and global travel perks for family moments.",
    highlights: ["Adaptive investing", "Smart leasing", "Family travel upgrades"],
  },
  {
    title: "Wisdom Keepers",
    age: "55+",
    description:
      "Guided retirement income, elder protection protocols, and legacy planning with collaborative trust vaults.",
    highlights: ["Protected payouts", "Care navigation", "Estate co-pilots"],
  },
];

const solutions = [
  {
    title: "Lifestyle Leasing",
    description:
      "Upgrade vehicles, smart homes, and immersive tech with agile leasing cycles that flex to your lifestyle.",
    icon: Squares2X2Icon,
  },
  {
    title: "Signature Loans",
    description:
      "AI-collaborative lending that recognizes alternative income, multi-earner households, and passion ventures.",
    icon: BanknotesIcon,
  },
  {
    title: "Global Concierge",
    description:
      "Dedicated specialists orchestrate travel, tax optimization, and cross-border advisory in real time.",
    icon: GlobeAltIcon,
  },
  {
    title: "Proactive Security",
    description:
      "Quantum-grade encryption, adaptive fraud shielding, and 4D behavioral biometrics keep your wealth safe.",
    icon: ShieldCheckIcon,
  },
];

const testimonials = [
  {
    quote:
      "QuantumBank reimagined financial planning for every member of our family—from our youngest to my parents. The platform feels alive and empathetic.",
    author: "Sahana Reed",
    role: "Chief Experience Officer & QuantumBank client since 2021",
  },
  {
    quote:
      "The leasing concierge moved our company fleet to EVs in 4 weeks. Their scenario simulation saved us 18% annually.",
    author: "Leonard Finch",
    role: "Founder, Finch Mobility",
  },
];

const faqs = [
  {
    question: "How do QuantumBank cards adapt to my spending?",
    answer:
      "Every card learns your rhythm. You can set contextual guardrails, location zones, and purchase intents. The dynamic e-ink face shows personalized insights in real time.",
  },
  {
    question: "Is my data secure with quantum computing on the horizon?",
    answer:
      "We deploy quantum-resistant lattice cryptography, continuous threat rehearsals, and zero-knowledge vaults so your data remains sealed even in post-quantum futures.",
  },
  {
    question: "Can I co-manage accounts with family members?",
    answer:
      "Yes. Shared vaults let you invite collaborators with granular permissions. Instantly approve transactions, exchange secure messages, and craft goals together.",
  },
];

function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={`space-y-5 ${align === "center" ? "text-center mx-auto" : ""} max-w-3xl`}>
      <p className="section-eyebrow">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
      {description ? (
        <p className={`section-description ${align === "center" ? "mx-auto" : ""}`}>
          {description}
        </p>
      ) : null}
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="relative z-10">
      <div className="absolute inset-0 -z-10 bg-gradient-mesh opacity-60" />
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_top,_rgba(66,93,255,0.3),_transparent_65%)]" />
      <div className="absolute inset-y-0 left-0 -z-30 w-full bg-[url('data:image/svg+xml,%3Csvg width=\'400\' height=\'400\' viewBox=\'0 0 200 200\' fill=\'none\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath fill=\'%230A0E27\' d=\'M0 0h200v200H0z\'/%3E%3Cg opacity=\'0.12\'%3E%3Cpath d=\'M0 40h200M0 80h200M0 120h200M0 160h200M40 0v200M80 0v200M120 0v200M160 0v200\' stroke=\'%23FFFFFF\' stroke-width=\'0.5\'/%3E%3C/g%3E%3C/svg%3E')] opacity-60" />

      <div className="relative mx-auto flex max-w-7xl flex-col px-6 pb-24 pt-10 lg:px-10">
        <nav className="flex items-center justify-between gap-6 py-6">
          <Link href="#" className="flex items-center gap-3 text-white">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary-400 to-accent-500 text-lg font-semibold">
              QB
            </span>
            <span className="text-xl font-semibold tracking-tight">QuantumBank</span>
          </Link>
          <div className="hidden items-center gap-10 text-sm text-white/70 lg:flex">
            {navigation.map((item) => (
              <Link key={item.name} href={item.href} className="transition hover:text-white">
                {item.name}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="#"
              className="hidden rounded-full border border-white/10 px-4 py-2 text-sm font-medium text-white/80 transition hover:text-white hover:border-white/30 lg:inline-flex"
            >
              Sign In
            </Link>
            <Link
              href="#"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary-500 via-primary-400 to-accent-500 px-4 py-2 text-sm font-semibold text-white shadow-glass transition hover:shadow-lg"
            >
              Join QuantumBank
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </nav>

        <section className="relative overflow-hidden rounded-3xl border border-white/5 bg-white/5 px-8 py-16 shadow-beam backdrop-blur-xl md:px-16" id="hero">
          <div className="absolute -left-32 top-10 h-64 w-64 rounded-full bg-primary-500/40 blur-3xl" />
          <div className="absolute -right-10 bottom-0 h-52 w-52 rounded-full bg-accent-500/40 blur-3xl" />

          <div className="relative grid gap-12 lg:grid-cols-2">
            <div className="space-y-8">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.4em] text-white/70">
                Banking beyond dimensions
              </p>
              <h1 className="text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
                A bank that evolves with every chapter of your life.
              </h1>
              <p className="max-w-xl text-lg text-white/70">
                QuantumBank orchestrates physical and virtual banking experiences tailored for every age. From first allowances to global asset orchestration, we design money around people—not the other way around.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="#cards"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary-500 via-primary-400 to-accent-500 px-6 py-3 text-sm font-semibold text-white shadow-glass transition"
                >
                  Explore cards
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
                <Link
                  href="#support"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 px-6 py-3 text-sm font-semibold text-white/80 transition hover:border-white/30 hover:text-white"
                >
                  Experience concierge
                </Link>
              </div>
              <div className="grid gap-6 text-sm sm:grid-cols-3">
                {stats.map((stat) => (
                  <div key={stat.label} className="rounded-2xl border border-white/5 bg-white/5 p-4">
                    <p className="text-2xl font-semibold text-white">{stat.value}</p>
                    <p className="text-white/60">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative flex items-center justify-center">
              <div className="absolute inset-0 -z-10 rounded-[32px] border border-white/10 bg-gradient-to-br from-white/15 to-white/0" />
              <div className="glass relative w-full max-w-md space-y-5 rounded-[28px] border border-white/10 p-6 shadow-glass">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-white/50">
                  <span>QuantumBank Vault</span>
                  <span>AI Sentinel</span>
                </div>
                <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-primary-500/40 via-primary-400/30 to-accent-500/30 p-5">
                  <div className="flex items-center justify-between text-xs text-white/70">
                    <span>Available balance</span>
                    <SparklesIcon className="h-4 w-4" />
                  </div>
                  <p className="mt-4 text-3xl font-semibold text-white">$128,420.42</p>
                  <div className="mt-6 grid gap-3 text-xs text-white/70">
                    <div className="flex items-center justify-between">
                      <span>Spend Optimizer</span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-[11px] text-white">
                        <CheckIcon className="h-3 w-3" /> Synced
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Family co-guardians</span>
                      <span>4 active</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Virtual cards</span>
                      <span>12 live</span>
                    </div>
                  </div>
                </div>
                <div className="grid gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center justify-between text-sm text-white/80">
                    <div className="flex items-center gap-3">
                      <DevicePhoneMobileIcon className="h-5 w-5" />
                      <div>
                        <p>Quantum ID: QNX-7783</p>
                        <p className="text-xs text-white/60">Biometric linked • Last sync 3m ago</p>
                      </div>
                    </div>
                    <button className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/70 transition hover:border-white/30 hover:text-white">
                      Manage
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-xs text-white/70">
                    <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                      <p className="text-white/50">Leasing approvals</p>
                      <p className="mt-2 text-lg font-semibold"><span className="text-accent-400">+4</span> this week</p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                      <p className="text-white/50">AI alerts</p>
                      <p className="mt-2 text-lg font-semibold">0 concerns</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <section className="mx-auto max-w-6xl space-y-16 px-6 py-24 lg:px-10" id="personal">
        <SectionHeader
          eyebrow="Personal ecosystems"
          title="Synchronized services for every generation"
          description="Built-in personalization engines craft financial experiences for young explorers, momentum builders, legacy architects, and wisdom keepers."
          align="center"
        />
        <div className="grid gap-8 lg:grid-cols-3">
          {productHighlights.map((product) => (
            <article key={product.title} className="glass relative flex h-full flex-col gap-5 rounded-3xl border border-white/5 p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-white">
                <product.icon className="h-6 w-6" />
              </div>
              <div className="space-y-3">
                <h3 className="text-2xl font-semibold text-white">{product.title}</h3>
                <p className="text-sm text-white/70">{product.description}</p>
              </div>
              <Link href={product.href ?? "#"} className="inline-flex items-center gap-2 text-sm font-semibold text-accent-300 transition hover:text-white">
                Discover journey <ArrowRightIcon className="h-4 w-4" />
              </Link>
              <div className="pointer-events-none absolute inset-0 rounded-3xl border border-white/5" />
            </article>
          ))}
        </div>
      </section>

      <section className="relative mx-auto max-w-6xl overflow-hidden rounded-[40px] border border-white/5 bg-gradient-to-br from-white/10 via-white/5 to-white/0 px-6 py-24 shadow-beam lg:px-16" id="cards">
        <div className="absolute -right-20 top-10 h-64 w-64 rounded-full bg-primary-500/30 blur-3xl" />
        <div className="absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-accent-500/20 blur-3xl" />
        <div className="relative z-10 grid gap-16 lg:grid-cols-[1.1fr,0.9fr]">
          <div className="space-y-10">
            <SectionHeader
              eyebrow="Quantum cards"
              title="Tactile elegance. Digital superpowers."
              description="Crafted with aerospace alloys and luminous polymers, QuantumBank cards merge physical prestige with adaptive virtual identities."
            />
            <div className="space-y-8">
              {cardFeatures.map((card) => (
                <div key={card.type} className="rounded-3xl border border-white/10 bg-white/5 p-8">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-semibold text-white">{card.type}</h3>
                    <CheckBadgeIcon className="h-6 w-6 text-accent-300" />
                  </div>
                  <ul className="mt-6 space-y-4 text-sm text-white/70">
                    {card.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3">
                        <div className="mt-0.5 h-5 w-5 flex-shrink-0 rounded-full bg-white/10 text-accent-300">
                          <CheckIcon className="h-5 w-5" />
                        </div>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="absolute -top-24 left-12 h-44 w-44 rounded-full bg-primary-400/30 blur-3xl" />
            <div className="absolute -bottom-20 right-8 h-36 w-36 rounded-full bg-accent-400/40 blur-3xl" />
            <div className="relative mx-auto flex w-full max-w-sm flex-col items-center gap-6">
              <div className="relative h-64 w-full max-w-[280px] rotate-[-6deg] rounded-[30px] border border-white/20 bg-gradient-to-br from-primary-500 via-primary-400 to-accent-500 p-6 shadow-2xl">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.4em] text-white/80">
                  <span>QuantumBank</span>
                  <ShieldCheckIcon className="h-5 w-5" />
                </div>
                <div className="mt-12 space-y-4">
                  <div className="text-2xl font-semibold tracking-widest text-white">
                    4921 8420 7734 1120
                  </div>
                  <div className="flex justify-between text-xs text-white/75">
                    <span>AVERY LUMEN</span>
                    <span>12/29</span>
                  </div>
                </div>
                <div className="absolute -bottom-8 right-6 rounded-full bg-white/15 px-4 py-1 text-xs uppercase tracking-[0.3em] text-white/80 shadow-lg">
                  LifePhase Credit
                </div>
              </div>
              <div className="relative h-56 w-full max-w-[260px] rotate-6 rounded-[28px] border border-white/15 bg-white/10 p-5 backdrop-blur-xl">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.4em] text-white/60">
                  <span>Virtual Horizon</span>
                  <DevicePhoneMobileIcon className="h-5 w-5" />
                </div>
                <div className="mt-10 space-y-3 text-white/80">
                  <div className="text-lg font-semibold">Dynamic limit</div>
                  <p className="text-sm text-white/60">$8,400 • Adjusted to travel itinerary</p>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-xs text-white/70">
                    Auto-freeze after 3 foreign transactions without biometric ping.
                  </div>
                </div>
                <div className="absolute -bottom-6 left-1/2 w-40 -translate-x-1/2 rounded-full bg-gradient-to-r from-primary-400 to-accent-400 px-4 py-2 text-center text-xs font-semibold text-white shadow-glass">
                  Tap to add to wallet
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl space-y-14 px-6 py-24 lg:px-10" id="advisory">
        <SectionHeader
          eyebrow="Adaptive journeys"
          title="Guiding every generation with precision"
          description="From first allowances to legacy stewardship, QuantumBank designs layered support that grows as your story unfolds."
          align="center"
        />
        <div className="grid gap-6 lg:grid-cols-4">
          {journeys.map((journey) => (
            <article key={journey.title} className="flex h-full flex-col space-y-6 rounded-3xl border border-white/10 bg-white/5 p-6">
              <div className="text-xs uppercase tracking-[0.4em] text-accent-200/80">{journey.age}</div>
              <h3 className="text-xl font-semibold text-white">{journey.title}</h3>
              <p className="text-sm text-white/70">{journey.description}</p>
              <ul className="space-y-3 text-sm text-white/70">
                {journey.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-center gap-2">
                    <ArrowRightIcon className="h-4 w-4 text-accent-300" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl space-y-16 px-6 py-24 lg:px-10" id="business">
        <div className="grid gap-14 lg:grid-cols-[0.9fr,1.1fr]">
          <div className="space-y-8">
            <SectionHeader
              eyebrow="Leasing & loans"
              title="Finance without friction"
              description="Whether you are launching a start-up, expanding a fleet, or enhancing your lifestyle, QuantumBank analyzes risk with context and compassion."
            />
            <div className="grid gap-6">
              {solutions.map((solution) => (
                <div key={solution.title} className="rounded-3xl border border-white/10 bg-white/5 p-6">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-white">
                      <solution.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white">{solution.title}</h3>
                      <p className="text-sm text-white/70">{solution.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="glass relative overflow-hidden rounded-[32px] border border-white/10 p-10">
            <div className="absolute -left-10 top-0 h-52 w-52 rounded-full bg-primary-500/30 blur-3xl" />
            <div className="absolute -right-14 bottom-0 h-40 w-40 rounded-full bg-accent-500/20 blur-3xl" />
            <div className="relative space-y-10">
              <div className="space-y-3">
                <p className="text-xs uppercase tracking-[0.4em] text-white/60">Scenario modeling</p>
                <h3 className="text-2xl font-semibold text-white">See your decisions before you make them</h3>
                <p className="text-sm text-white/70">
                  QuantumFlow models every rate, term, and lease scenario in under 2 seconds. Invite co-signers, advisors, or mentors to collaborate live.
                </p>
              </div>
              <div className="grid gap-4 text-sm text-white/75">
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <div className="flex items-center gap-3">
                    <ReceiptRefundIcon className="h-5 w-5" />
                    <span>Projected monthly lease</span>
                  </div>
                  <span className="font-semibold">$1,842</span>
                </div>
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <div className="flex items-center gap-3">
                    <UserGroupIcon className="h-5 w-5" />
                    <span>Shared approvals</span>
                  </div>
                  <span className="font-semibold">3 stakeholders</span>
                </div>
                <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <div className="flex items-center gap-3">
                    <ChartBarIcon className="h-5 w-5" />
                    <span>Projected ROI</span>
                  </div>
                  <span className="font-semibold text-accent-300">+18.6%</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <span className="rounded-full border border-white/10 px-4 py-2 text-xs text-white/70">Custom rate locks</span>
                <span className="rounded-full border border-white/10 px-4 py-2 text-xs text-white/70">ESG-aligned terms</span>
                <span className="rounded-full border border-white/10 px-4 py-2 text-xs text-white/70">Hybrid collateral</span>
              </div>
              <Link
                href="#"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary-500 to-accent-400 px-6 py-3 text-sm font-semibold text-white shadow-glass"
              >
                Get a bespoke quote
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl space-y-16 px-6 py-24 lg:px-10">
        <SectionHeader
          eyebrow="Human + AI"
          title="Concierge that never sleeps"
          description="Our hybrid concierge blends empathic specialists with real-time AI, orchestrating everything from travel reroutes to proactive fraud prevention."
          align="center"
        />
        <div className="grid gap-8 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article key={testimonial.author} className="glass flex h-full flex-col justify-between rounded-3xl border border-white/10 p-8">
              <p className="text-base text-white/80">“{testimonial.quote}”</p>
              <div className="mt-8 text-sm text-white/60">
                <p className="font-semibold text-white">{testimonial.author}</p>
                <p>{testimonial.role}</p>
              </div>
            </article>
          ))}
          <div className="glass flex h-full flex-col justify-between space-y-6 rounded-3xl border border-white/10 p-8" id="support">
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-white">24/7 QuantumConcierge</h3>
              <p className="text-sm text-white/70">
                Message us from any device, and a certified wealth partner plus our predictive AI respond instantly with contextual guidance.
              </p>
            </div>
            <div className="space-y-4 text-sm text-white/70">
              <div className="flex items-center gap-3">
                <ShieldCheckIcon className="h-5 w-5 text-accent-300" />
                <span>Real-time anomaly shielding</span>
              </div>
              <div className="flex items-center gap-3">
                <DevicePhoneMobileIcon className="h-5 w-5 text-accent-300" />
                <span>Tap-to-video with your dedicated team</span>
              </div>
              <div className="flex items-center gap-3">
                <ArrowRightIcon className="h-5 w-5 text-accent-300" />
                <span>Seamless handoff between digital & human support</span>
              </div>
            </div>
            <Link
              href="#"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-6 py-3 text-sm font-semibold text-white/80 transition hover:border-white/30 hover:text-white"
            >
              Meet your concierge
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl rounded-[36px] border border-white/10 bg-white/5 px-6 py-20 shadow-beam lg:px-16">
        <SectionHeader
          eyebrow="Curious minds"
          title="Answers before you even ask"
          description="QuantumBank is engineered to feel like your most trusted advisor from day one."
          align="center"
        />
        <div className="mt-12 grid gap-6 text-left text-sm text-white/75">
          {faqs.map((faq) => (
            <details key={faq.question} className="group rounded-2xl border border-white/10 bg-white/5 p-6 transition">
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

      <footer className="mx-auto mt-24 w-full max-w-6xl rounded-3xl border border-white/10 bg-white/5 px-6 py-12 text-sm text-white/60 lg:px-10">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-4">
            <Link href="#" className="flex items-center gap-3 text-white">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary-400 to-accent-500 text-lg font-semibold">
                QB
              </span>
              <span className="text-xl font-semibold tracking-tight">QuantumBank</span>
            </Link>
            <p className="max-w-md text-sm text-white/60">
              Future-ready banking crafted with empathy, powered by quantum-grade intelligence.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 text-xs uppercase tracking-[0.4em] text-white/50">
            <span>Privacy</span>
            <span>Security</span>
            <span>Terms</span>
            <span>Careers</span>
            <span>Investor</span>
          </div>
        </div>
        <div className="mt-8 border-t border-white/10 pt-6 text-xs text-white/50">
          © {new Date().getFullYear()} QuantumBank. Crafted for the quantum future.
        </div>
      </footer>
    </main>
  );
}
