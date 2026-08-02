import { serve } from "@std/http";
import { gatewayEnvSchema, loadEnv } from "../shared/env.ts";
import { corsHeaders, handleCors, json, mergeHeaders } from "../shared/http.ts";
import { proxyRequest } from "../shared/proxy.ts";

const env = loadEnv(gatewayEnvSchema);

serve(
  (req) => {
    const corsResponse = handleCors(req, env.CORS_ALLOW_ORIGIN);
    if (corsResponse) return corsResponse;

    const { pathname } = new URL(req.url);

    if (pathname === "/health") {
      return json(
        {
          status: "healthy",
          service: env.SERVICE_NAME,
          timestamp: new Date().toISOString(),
          region: env.DENO_REGION ?? "unknown",
          services: {
            auth: env.AUTH_SERVICE_URL,
            ai: env.AI_SERVICE_URL,
          },
        },
        {},
        env.CORS_ALLOW_ORIGIN,
      );
    }

    if (pathname.startsWith("/auth/")) {
      return proxyRequest(
        req,
        env.AUTH_SERVICE_URL,
        pathname,
        env.CORS_ALLOW_ORIGIN,
      );
    }

    if (pathname.startsWith("/ai/")) {
      return proxyRequest(
        req,
        env.AI_SERVICE_URL,
        pathname,
        env.CORS_ALLOW_ORIGIN,
      );
    }

    return new Response(
      `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>MBTQ Edge Gateway</title>
    <style>
      :root { color-scheme: dark; }
      body {
        margin: 0;
        min-height: 100vh;
        display: grid;
        place-items: center;
        font-family: Inter, system-ui, sans-serif;
        background: linear-gradient(135deg, #111827, #4c1d95 60%, #db2777);
        color: #f8fafc;
      }
      main {
        width: min(720px, calc(100% - 2rem));
        padding: 2rem;
        border-radius: 24px;
        background: rgba(15, 23, 42, 0.78);
        box-shadow: 0 24px 80px rgba(0, 0, 0, 0.35);
      }
      .grid {
        display: grid;
        gap: 1rem;
        grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
        margin-top: 1.5rem;
      }
      .card {
        padding: 1rem;
        border-radius: 18px;
        background: rgba(30, 41, 59, 0.75);
      }
      code { font-family: ui-monospace, monospace; }
    </style>
  </head>
  <body>
    <main>
      <p>MBTQ • Deno Deploy • Edge Gateway</p>
      <h1>Ready for global traffic.</h1>
      <p>
        This gateway fronts auth and AI edge services with Deno-native routing,
        current std/http primitives, and schema-validated request handling.
      </p>
      <div class="grid">
        <section class="card">
          <h2>Gateway</h2>
          <p><code>/health</code></p>
        </section>
        <section class="card">
          <h2>Auth</h2>
          <p><code>/auth/*</code> → ${env.AUTH_SERVICE_URL}</p>
        </section>
        <section class="card">
          <h2>AI</h2>
          <p><code>/ai/*</code> → ${env.AI_SERVICE_URL}</p>
        </section>
      </div>
    </main>
  </body>
</html>`,
      {
        headers: mergeHeaders(
          { "content-type": "text/html; charset=utf-8" },
          corsHeaders(env.CORS_ALLOW_ORIGIN),
        ),
      },
    );
  },
  { port: env.PORT },
);
