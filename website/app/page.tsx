import Image from "next/image";
import HeroScene from "../components/HeroScene";
import ServiceCard from "../components/ServiceCard";

const services = [
  {
    title: "Industrial 3D Printing",
    description:
      "End-to-end additive manufacturing for prototypes and production runs using engineered polymers, carbon fiber composites, and metal alloys.",
    bulletPoints: [
      "SLA, SLS, MJF, FDM, and DMLS systems",
      "Dimensional QA with digital twin traceability",
      "Surface finishing, dyeing, plating, and painting",
    ],
    accent: "#6f59ff",
    icon: (
      <svg viewBox="0 0 32 32" className="h-8 w-8 text-white" fill="none">
        <path
          d="M6 10 16 4l10 6v12l-10 6-10-6V10Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16 16v12"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="16" cy="16" r="3" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: "Advanced CAD Design",
    description:
      "Multidisciplinary CAD modelling, topology optimization, and DFM for aerospace, robotics, wearables, and consumer hardware teams.",
    bulletPoints: [
      "Parametric design & generative workflows",
      "Simulation-driven validation & FEA",
      "Configurable assemblies with BOM handoff",
    ],
    accent: "#45d1ff",
    icon: (
      <svg viewBox="0 0 32 32" className="h-8 w-8 text-white" fill="none">
        <path
          d="M20 20v8l-4 2-4-2v-8"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8 12V8l8-4 8 4v4l-8 4-8-4Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="m8 12 8 4 8-4"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Custom PCB Manufacturing",
    description:
      "Rapid-turn PCB fabrication, component sourcing, and assembly with automated test harnesses tuned to your firmware requirements.",
    bulletPoints: [
      "Rigid, flex, and rigid-flex stackups",
      "DFM & DFT reviews in 48 hours",
      "Functional testing with custom fixtures",
    ],
    accent: "#ffac5c",
    icon: (
      <svg viewBox="0 0 32 32" className="h-8 w-8 text-white" fill="none">
        <rect
          x="6"
          y="6"
          width="20"
          height="20"
          rx="3"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="M10 18h12M16 12v12"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="12" cy="12" r="1" fill="currentColor" />
        <circle cx="20" cy="12" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: "Precision CNC Machining",
    description:
      "Five-axis CNC milling & turning with aerospace-grade tolerances, post-processing, and CMM inspection for production-ready parts.",
    bulletPoints: [
      "Micron-level finishing & inspection",
      "Exotics: Inconel, PEEK, titanium",
      "Rapid tooling and hybrid workflows",
    ],
    accent: "#7ef6c0",
    icon: (
      <svg viewBox="0 0 32 32" className="h-8 w-8 text-white" fill="none">
        <path
          d="M6 22h20"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M10 22V10l6-4 6 4v12"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12 22v4h8v-4"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

const stats = [
  { label: "On-time delivery", value: "98.7%" },
  { label: "Parts shipped", value: "42K+" },
  { label: "Layer resolution", value: "25 μm" },
  { label: "Machine uptime", value: "99.3%" },
];

const workflow = [
  {
    title: "Discovery & Feasibility",
    body: "We audit requirements, constraints, and target environment to define the right manufacturing path.",
  },
  {
    title: "Digital Twin Authoring",
    body: "Our CAD and electronics groups collaborate on a unified digital twin with simulation-backed validation.",
  },
  {
    title: "Production & QA",
    body: "Automated tooling sets, inline metrology, and traceable QC deliver repeatable results at scale.",
  },
  {
    title: "Launch & Iteration",
    body: "Firmware flashing, packaging, and logistics support keep hardware launches on schedule.",
  },
];

const technology = [
  "Multi-axis Haas & DMG Mori centers",
  "EOS, Formlabs, Markforged, and HP additive platforms",
  "Pick-and-place SMT lines with AOI & X-ray",
  "Material traceability & ISO 13485 compliant workflows",
];

export default function Home() {
  return (
    <div className="relative isolate overflow-hidden">
      <div className="noise-overlay" />
      <main className="relative flex min-h-screen flex-col text-white">
        <section className="relative overflow-hidden">
          <div className="absolute -right-20 top-14 hidden h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle_at_center,_rgba(111,89,255,0.35),_transparent_62%)] blur-2xl lg:block" />
          <div className="mx-auto flex w-full max-w-7xl flex-col-reverse items-center gap-16 px-6 pb-24 pt-28 sm:px-10 lg:flex-row lg:items-start lg:pb-36 lg:pt-36">
            <div className="relative z-10 w-full max-w-xl space-y-8 text-left">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-white/60 backdrop-blur">
                3D • CAD • PCB • CNC
              </span>
              <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Build remarkable hardware with atom-accurate digital craft.
              </h1>
              <p className="text-lg text-white/70 lg:text-xl">
                VertexForge Labs fuses additive, subtractive, and electronic manufacturing into a single agile team.
                From industrial prototypes to production-ready assemblies, we engineer parts that ship faster and perform longer.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#6f59ff] via-[#45d1ff] to-[#9ef1ff] px-8 py-3 text-sm font-semibold uppercase tracking-wide text-[#050a16] shadow-[0_20px_60px_-25px_rgba(111,89,255,0.9)] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  Launch Your Project
                </a>
                <a
                  href="#capabilities"
                  className="inline-flex items-center justify-center rounded-full border border-white/20 px-8 py-3 text-sm font-semibold uppercase tracking-wide text-white/80 backdrop-blur transition-colors duration-200 hover:border-white/40"
                >
                  View Capabilities
                </a>
              </div>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-center backdrop-blur"
                  >
                    <div className="text-lg font-semibold text-white">{stat.value}</div>
                    <div className="text-xs uppercase tracking-[0.22em] text-white/50">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative w-full max-w-xl self-stretch lg:max-w-2xl">
              <div className="relative mx-auto aspect-square w-full overflow-hidden rounded-[3rem] border border-white/10 bg-white/5 shadow-[0_80px_120px_-80px_rgba(0,0,0,0.8)] backdrop-blur">
                <HeroScene />
              </div>
              <div className="pointer-events-none absolute -left-10 bottom-10 hidden h-32 w-52 rounded-[2rem] border border-white/10 bg-white/5 px-6 py-4 backdrop-blur lg:flex lg:flex-col lg:justify-between">
                <div className="text-xs uppercase tracking-[0.32em] text-white/60">
                  Production Queue
                </div>
                <div className="text-lg font-semibold text-white">Next run: 14:30 UTC</div>
                <div className="text-xs text-white/50">
                  3-axis CNC · Aerospace aluminium · Batch of 120 pcs
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="relative border-t border-white/10 bg-white/[0.01]">
          <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_-20%,rgba(99,91,255,0.18),transparent_60%)]" />
          <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-12 px-6 py-24 sm:px-10 lg:py-28">
            <div className="max-w-3xl space-y-4">
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Integrated services across the entire product journey.
              </h2>
              <p className="text-base text-white/65">
                We unite mechanical, electrical, and manufacturing disciplines so your vision transitions from CAD
                to production without friction. Each service tier connects seamlessly with our digital thread.
              </p>
            </div>
            <div className="grid gap-8 lg:grid-cols-2">
              {services.map((service) => (
                <ServiceCard key={service.title} {...service} />
              ))}
            </div>
          </div>
        </section>

        <section
          id="capabilities"
          className="relative mx-auto flex w-full max-w-7xl flex-col gap-12 px-6 py-24 sm:px-10 lg:py-32"
        >
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Digital-first manufacturing orchestrated by realtime telemetry.
              </h2>
              <p className="text-base text-white/70">
                Every machine in the VertexForge network feeds into a telemetry mesh that logs temperature, vibration,
                and torque in real time. That data fuels adaptive tool paths and predictive maintenance, letting us
                run faster without sacrificing tolerances.
              </p>
              <div className="grid gap-4 text-sm text-white/70">
                {technology.map((line) => (
                  <div
                    key={line}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur"
                  >
                    <span className="inline-flex h-2 w-2 rounded-full bg-gradient-to-r from-[#6f59ff] to-[#45d1ff]" />
                    {line}
                  </div>
                ))}
              </div>
            </div>
            <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/5 p-8 backdrop-blur">
              <div className="mb-6 text-xs uppercase tracking-[0.3em] text-white/50">
                Sample Project Timeline
              </div>
              <div className="space-y-6">
                {workflow.map((step, idx) => (
                  <div key={step.title} className="relative pl-10">
                    <div className="absolute left-0 top-1 flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-sm font-semibold text-white">
                      {idx + 1}
                    </div>
                    <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                    <p className="text-sm text-white/60">{step.body}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 rounded-2xl border border-white/10 bg-black/30 p-6 text-sm text-white/60">
                <p>
                  Need validation for regulated industries? Our quality stack includes PPAP, FAIR, material certs,
                  and ISO-aligned documentation, ready for your compliance auditors.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="relative border-t border-white/10 bg-white/[0.01]">
          <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-12 px-6 py-24 sm:px-10 lg:flex-row lg:items-center lg:py-28">
            <div className="flex-1 space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-white/60 backdrop-blur">
                Trusted Results
              </span>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Human expertise meets autonomous production intelligence.
              </h2>
              <p className="text-base text-white/70">
                Our engineers sit inside the production loop. Machine learning agents flag anomalies while seasoned
                machinists and electronics experts fine-tune each iteration. That hybrid approach means your parts
                arrive within spec and on schedule—every time.
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-sm text-white/70 backdrop-blur">
                  <div className="mb-2 text-2xl font-semibold text-white">ISO 9001</div>
                  Quality system certified with serialized batch tracking and digitally signed COCs.
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-sm text-white/70 backdrop-blur">
                  <div className="mb-2 text-2xl font-semibold text-white">72 hrs</div>
                  Average turnaround for validated prototypes including finishing and dimensional reports.
                </div>
              </div>
            </div>
            <div className="relative flex-1">
              <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-black/40 p-8 backdrop-blur">
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <div className="text-xs uppercase tracking-[0.24em] text-white/60">Live Telemetry</div>
                    <div className="text-2xl font-semibold text-white">ForgeOS Control Hub</div>
                  </div>
                  <Image
                    src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=400&q=80"
                    alt="Factory telemetry"
                    width={96}
                    height={64}
                    className="h-16 w-24 rounded-2xl object-cover"
                  />
                </div>
                <div className="space-y-4 text-sm text-white/70">
                  <div className="flex items-center justify-between rounded-xl bg-white/5 px-4 py-3">
                    <span>HP MJF 580 · Nylon 12</span>
                    <span className="text-[#45d1ff]">Layer 118 / 220</span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl bg-white/5 px-4 py-3">
                    <span>Haas UMC-750 · Ti6Al4V</span>
                    <span className="text-[#7ef6c0]">Tolerance ±5 μm</span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl bg-white/5 px-4 py-3">
                    <span>Pick & Place Line 2</span>
                    <span className="text-[#ffac5c]">Batch QA: PASS</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="relative border-t border-white/10 bg-[radial-gradient(circle_at_20%_0%,rgba(126,246,192,0.2),transparent_55%)]"
        >
          <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-12 px-6 py-24 sm:px-10 lg:flex-row lg:items-center lg:py-32">
            <div className="flex-1 space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-white/60 backdrop-blur">
                let&apos;s fabricate
              </span>
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Tell us about your next breakthrough.
              </h2>
              <p className="text-base text-white/70">
                Send CAD, BOMs, Gerbers, or napkin sketches. Our engineers respond within one business day with a
                manufacturability review, budgetary quote, and timeline.
              </p>
              <div className="flex flex-col gap-4 text-sm text-white/65">
                <div>
                  <div className="text-xs uppercase tracking-[0.32em] text-white/40">Email</div>
                  <a
                    href="mailto:build@vertexforge.xyz"
                    className="text-lg font-semibold text-white transition-opacity hover:opacity-80"
                  >
                    build@vertexforge.xyz
                  </a>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.32em] text-white/40">Phone</div>
                  <a
                    href="tel:+14085550123"
                    className="text-lg font-semibold text-white transition-opacity hover:opacity-80"
                  >
                    +1 (408) 555-0123
                  </a>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-[0.32em] text-white/40">HQ</div>
                  <p className="text-lg font-semibold text-white">
                    2150 Quantum Way, San Jose, CA
                  </p>
                </div>
              </div>
            </div>
            <div className="relative flex-1">
              <form className="space-y-6 rounded-[2.5rem] border border-white/10 bg-white/5 p-8 backdrop-blur">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs uppercase tracking-[0.28em] text-white/50">
                      Name
                    </label>
                    <input
                      type="text"
                      placeholder="Your name"
                      className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none transition-colors focus:border-white/40"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="text-xs uppercase tracking-[0.28em] text-white/50">
                      Company
                    </label>
                    <input
                      type="text"
                      placeholder="Organization"
                      className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none transition-colors focus:border-white/40"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs uppercase tracking-[0.28em] text-white/50">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="you@company.com"
                    className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none transition-colors focus:border-white/40"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs uppercase tracking-[0.28em] text-white/50">
                    Project Details
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Materials, quantities, target timelines…"
                    className="rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white outline-none transition-colors focus:border-white/40"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-gradient-to-r from-[#6f59ff] to-[#45d1ff] px-8 py-3 text-sm font-semibold uppercase tracking-[0.28em] text-[#050a16] shadow-[0_25px_60px_-20px_rgba(99,91,255,0.8)] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  Request A Quote
                </button>
                <p className="text-center text-xs text-white/50">
                  We operate under NDA by default and can join your secure workspace on request.
                </p>
              </form>
            </div>
          </div>
        </section>

        <footer className="border-t border-white/10 bg-black/40">
          <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-6 px-6 py-10 text-sm text-white/50 sm:flex-row sm:px-10">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10">
                <Image src="/logo.svg" alt="VertexForge Labs" width={28} height={28} />
              </div>
              <div className="text-white/70">VertexForge Labs · Integrated Manufacturing Studio</div>
            </div>
            <div className="flex items-center gap-6 text-xs uppercase tracking-[0.28em]">
              <a href="#services" className="transition-opacity hover:opacity-80">
                Services
              </a>
              <a href="#capabilities" className="transition-opacity hover:opacity-80">
                Capabilities
              </a>
              <a href="#contact" className="transition-opacity hover:opacity-80">
                Contact
              </a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
