import { z } from "zod";

const appEnvSchema = z.object({
  CORS_ALLOW_ORIGIN: z.string().default("*"),
  SERVICE_NAME: z.string().default("MBTQ Edge"),
  PORT: z.coerce.number().int().min(1).max(65535).default(8000),
});

export const authEnvSchema = appEnvSchema.extend({
  AUTH_UPSTREAM_URL: z.string().url().optional(),
});

export const aiEnvSchema = appEnvSchema.extend({
  AI_UPSTREAM_URL: z.string().url().optional(),
  RATE_LIMIT_MAX: z.coerce.number().int().min(1).default(60),
  RATE_LIMIT_WINDOW_MS: z.coerce.number().int().min(1000).default(60_000),
});

export const gatewayEnvSchema = appEnvSchema.extend({
  AUTH_SERVICE_URL: z.string().url().default("http://127.0.0.1:8001"),
  AI_SERVICE_URL: z.string().url().default("http://127.0.0.1:8002"),
  DENO_REGION: z.string().optional(),
});

export function loadEnv<T>(schema: z.ZodType<T>): T {
  return schema.parse(Deno.env.toObject());
}
