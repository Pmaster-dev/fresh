import { serve } from "@std/http";
import { z } from "zod";
import { authEnvSchema, loadEnv } from "../shared/env.ts";
import { handleCors, json } from "../shared/http.ts";
import { proxyRequest } from "../shared/proxy.ts";

const env = loadEnv(authEnvSchema);

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

const signupSchema = loginSchema.extend({
  deafProfile: z
    .object({
      displayName: z.string().min(1).max(80).optional(),
      locale: z.string().min(2).max(16).optional(),
      accessNeeds: z.array(z.string().min(1).max(80)).max(12).optional(),
    })
    .optional(),
});

const verifySchema = z.object({
  token: z.string().min(1),
});

serve(
  async (req) => {
    const corsResponse = handleCors(req, env.CORS_ALLOW_ORIGIN);
    if (corsResponse) return corsResponse;

    const { pathname } = new URL(req.url);

    if (pathname === "/health") {
      return json(
        {
          service: env.SERVICE_NAME,
          status: "healthy",
          upstreamConfigured: Boolean(env.AUTH_UPSTREAM_URL),
        },
        {},
        env.CORS_ALLOW_ORIGIN,
      );
    }

    if (pathname === "/auth/verify" && req.method === "POST") {
      const authHeader = req.headers.get("authorization")?.replace(
        /^Bearer\s+/i,
        "",
      );
      const parsedBody = verifySchema.safeParse({
        token: authHeader ??
          await req.clone().json().then((body) => body?.token).catch(() =>
            undefined
          ),
      });
      if (!parsedBody.success) {
        return json(
          {
            error: "Invalid verify payload",
            issues: parsedBody.error.flatten(),
          },
          { status: 400 },
          env.CORS_ALLOW_ORIGIN,
        );
      }
    }

    if (pathname === "/auth/login" && req.method === "POST") {
      const parsedBody = loginSchema.safeParse(
        await req.clone().json().catch(() => ({})),
      );
      if (!parsedBody.success) {
        return json(
          {
            error: "Invalid login payload",
            issues: parsedBody.error.flatten(),
          },
          { status: 400 },
          env.CORS_ALLOW_ORIGIN,
        );
      }
    }

    if (pathname === "/auth/signup" && req.method === "POST") {
      const parsedBody = signupSchema.safeParse(
        await req.clone().json().catch(() => ({})),
      );
      if (!parsedBody.success) {
        return json(
          {
            error: "Invalid signup payload",
            issues: parsedBody.error.flatten(),
          },
          { status: 400 },
          env.CORS_ALLOW_ORIGIN,
        );
      }
    }

    if (pathname.startsWith("/auth/")) {
      return proxyRequest(
        req,
        env.AUTH_UPSTREAM_URL,
        pathname,
        env.CORS_ALLOW_ORIGIN,
      );
    }

    return json(
      {
        service: env.SERVICE_NAME,
        message: "DeafAUTH edge service ready.",
        routes: ["/health", "/auth/login", "/auth/signup", "/auth/verify"],
      },
      {},
      env.CORS_ALLOW_ORIGIN,
    );
  },
  { port: env.PORT },
);
