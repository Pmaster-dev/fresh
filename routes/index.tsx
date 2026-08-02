import { define } from "../utils.ts";

const stack = [
  {
    label: "Fresh 2.0 beta",
    detail: "Express-style routing, islands, and modern DX without leaving Deno.",
  },
  {
    label: "Optional Vite layer",
    detail: "HMR and plugin ecosystem when you want faster UI iteration loops.",
  },
  {
    label: "Deno 2.3 runtime",
    detail: "Native TypeScript, zero config ergonomics, and edge-ready performance.",
  },
  {
    label: "Deno Deploy",
    detail: "Global edge regions and instant launches built for viral product moments.",
  },
];

const features = [
  {
    eyebrow: "Deaf-first foundations",
    title: "Accessible by default",
    copy: "Visual hierarchy, high-contrast surfaces, and clear interaction states keep the interface inclusive from day one.",
  },
  {
    eyebrow: "MBTQ product system",
    title: "Sleek control center",
    copy: "A cleaner landing page organizes launch priorities, platform pillars, and deployment steps into one polished snapshot.",
  },
  {
    eyebrow: "Scale story",
    title: "Built for launch velocity",
    copy: "From weekend setup to edge deployment, the interface now presents the path to millions with modern product framing.",
  },
];

const launchPlan = [
  {
    day: "Friday PM",
    title: "Initialize the app",
    detail: "Stand up a Fresh 2.0 workspace, enable Vite for HMR, and start shaping routes, islands, and components.",
  },
  {
    day: "Saturday",
    title: "Ship to Deno Deploy",
    detail: "Connect the repository, add environment variables, and publish a globally distributed production snapshot.",
  },
  {
    day: "Sunday",
    title: "Pressure test the edge",
    detail: "Load test health endpoints, watch latency, and verify the platform story is ready for public traffic.",
  },
];

const metrics = [
  { value: "35", label: "edge regions" },
  { value: "0ms*", label: "cold-start ambition" },
  { value: "2.0", label: "Fresh beta momentum" },
  { value: "∞", label: "room to grow" },
];

export default define.page(function Home(ctx) {
  ctx.state.title = "MBTQ Fresh 2.0";

  return (
    <main class="page-shell">
      <section class="hero">
        <div class="hero__backdrop hero__backdrop--one" />
        <div class="hero__backdrop hero__backdrop--two" />

        <div class="hero__content">
          <div class="hero__copy">
            <p class="eyebrow">MBTQ Fresh 2.0 + Deno Deploy</p>
            <h1>Modern interface. Sleek snapshot. Ready to scale.</h1>
            <p class="hero__lede">
              A cleaned-up Fresh experience that reframes the starter into a
              polished launch surface for Deaf-first, accessibility-aware,
              edge-deployed products.
            </p>

            <div class="hero__actions">
              <a class="button button--primary" href="#launch-plan">
                Review launch plan
              </a>
              <a class="button button--secondary" href="#modern-stack">
                Explore the stack
              </a>
            </div>
          </div>

          <aside class="hero__panel" aria-label="Platform snapshot">
            <div class="hero__panel-card">
              <span class="panel-kicker">December 2024 update</span>
              <h2>Fresh 2.0 beta with optional Vite workflow</h2>
              <p>
                HMR, Deno-native tooling, and edge deployment now sit in a
                single product story instead of the default counter demo.
              </p>
            </div>

            <div class="metrics-grid">
              {metrics.map((metric) => (
                <div class="metric-card" key={metric.label}>
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>

      <section class="content-section" id="modern-stack">
        <div class="section-heading">
          <p class="eyebrow">The modern stack</p>
          <h2>Fresh 2.0 layered for launch speed</h2>
          <p>
            The interface now highlights the platform arc from framework to
            deployment with clearer hierarchy and a more product-ready visual
            system.
          </p>
        </div>

        <div class="stack-grid">
          {stack.map((item, index) => (
            <article class="stack-card" key={item.label}>
              <span class="stack-card__index">0{index + 1}</span>
              <h3>{item.label}</h3>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section class="content-section content-section--tight">
        <div class="section-heading">
          <p class="eyebrow">Why this refresh works</p>
          <h2>Cleaner structure, sharper messaging</h2>
        </div>

        <div class="feature-grid">
          {features.map((feature) => (
            <article class="feature-card" key={feature.title}>
              <p class="feature-card__eyebrow">{feature.eyebrow}</p>
              <h3>{feature.title}</h3>
              <p>{feature.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section class="content-section" id="launch-plan">
        <div class="section-heading">
          <p class="eyebrow">Weekend launch plan</p>
          <h2>Three beats from setup to scale</h2>
        </div>

        <div class="timeline">
          {launchPlan.map((item) => (
            <article class="timeline-card" key={item.day}>
              <span class="timeline-card__day">{item.day}</span>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
});
