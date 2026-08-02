import { define } from "../utils.ts";

const stack = [
  {
    label: "Fresh 2.0",
    detail: "File-based routes, islands, and modern DX without leaving Deno.",
  },
  {
    label: "Zod 4.4 validation",
    detail:
      "Schema-checked edge payloads and environment variables before traffic hits upstream services.",
  },
  {
    label: "Deno-native edge services",
    detail:
      "Current std/http handlers keep the gateway, auth, and AI services portable across local and Deploy runtimes.",
  },
  {
    label: "Deno Deploy",
    detail:
      "Global edge regions and instant launches built for viral product moments.",
  },
];

const features = [
  {
    eyebrow: "Deaf-first foundations",
    title: "Accessible by default",
    copy:
      "Visual hierarchy, high-contrast surfaces, and clear interaction states keep the interface inclusive from day one.",
  },
  {
    eyebrow: "Edge service kit",
    title: "Gateway plus focused workers",
    copy:
      "A Deno Deploy-ready gateway now routes auth and AI traffic into dedicated edge entrypoints with small, auditable modules.",
  },
  {
    eyebrow: "Scale story",
    title: "Built for launch velocity",
    copy:
      "From weekend setup to edge deployment, the repo now carries concrete service entrypoints instead of launch-story copy alone.",
  },
];

const launchPlan = [
  {
    day: "Friday PM",
    title: "Wire the edge services",
    detail:
      "Run the gateway, auth, and AI entrypoints locally with Deno tasks and lock down payloads with Zod schemas.",
  },
  {
    day: "Saturday",
    title: "Connect upstream providers",
    detail:
      "Set auth and AI upstream URLs plus CORS settings in Deno Deploy so the edge layer can proxy real services.",
  },
  {
    day: "Sunday",
    title: "Pressure test the edge",
    detail:
      "Load test health endpoints, watch latency, and verify the platform story is ready for public traffic.",
  },
];

const metrics = [
  { value: "35", label: "edge regions" },
  { value: "3", label: "edge services" },
  { value: "4.4", label: "Zod major" },
  { value: "∞", label: "scale story" },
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
            <p class="eyebrow">MBTQ Fresh + Deno Deploy edge stack</p>
            <h1>Modern interface. Real edge entrypoints. Ready to scale.</h1>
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
              <span class="panel-kicker">August 2026 update</span>
              <h2>Fresh UI plus deploy-ready auth, gateway, and AI edges</h2>
              <p>
                The starter now ships concrete Deno-native service entrypoints,
                current std/http primitives, and Zod-backed validation for the
                launch weekend path.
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
