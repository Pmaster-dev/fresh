import { serve } from "@std/http";
import { aiEnvSchema, loadEnv } from "../shared/env.ts";
import { handleCors, json } from "../shared/http.ts";
import { proxyRequest } from "../shared/proxy.ts";

const env = loadEnv(aiEnvSchema);
const rateLimiter = new Map<string, { count: number; resetAt: number }>();

function getClientId(req: Request) {
  return req.headers.get("cf-connecting-ip") ??
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "anonymous";
}

function isRateLimited(clientId: string) {
  const now = Date.now();
  const current = rateLimiter.get(clientId);

  if (!current || current.resetAt <= now) {
    rateLimiter.set(clientId, {
      count: 1,
      resetAt: now + env.RATE_LIMIT_WINDOW_MS,
    });
    return false;
  }

  if (current.count >= env.RATE_LIMIT_MAX) {
    return true;
  }

  current.count += 1;
  return false;
}

serve(
  (req) => {
    const corsResponse = handleCors(req, env.CORS_ALLOW_ORIGIN);
    if (corsResponse) return corsResponse;

    const { pathname } = new URL(req.url);

    if (pathname === "/health") {
      return json(
        {
          service: env.SERVICE_NAME,
          status: "healthy",
          upstreamConfigured: Boolean(env.AI_UPSTREAM_URL),
          rateLimit: {
            max: env.RATE_LIMIT_MAX,
            windowMs: env.RATE_LIMIT_WINDOW_MS,
          },
        },
        {},
        env.CORS_ALLOW_ORIGIN,
      );
    }

    if (!pathname.startsWith("/ai/")) {
      return json(
        {
          service: env.SERVICE_NAME,
          message: "AI router ready.",
          routes: ["/health", "/ai/*"],
        },
        {},
        env.CORS_ALLOW_ORIGIN,
      );
    }

    if (isRateLimited(getClientId(req))) {
      return json(
        {
          error: "Rate limit exceeded",
          retryAfterMs: env.RATE_LIMIT_WINDOW_MS,
        },
        {
          status: 429,
          headers: { "retry-after": `${env.RATE_LIMIT_WINDOW_MS / 1000}` },
        },
        env.CORS_ALLOW_ORIGIN,
      );
    }

    return proxyRequest(
      req,
      env.AI_UPSTREAM_URL,
      pathname,
      env.CORS_ALLOW_ORIGIN,
    );
  },
  { port: env.PORT },
);
