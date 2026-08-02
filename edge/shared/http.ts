const jsonHeaders = {
  "content-type": "application/json; charset=utf-8",
};

export function corsHeaders(origin = "*") {
  return {
    "access-control-allow-origin": origin,
    "access-control-allow-methods": "GET, POST, OPTIONS",
    "access-control-allow-headers": "content-type, authorization",
    "access-control-max-age": "86400",
  };
}

export function mergeHeaders(...groups: Array<HeadersInit | undefined>) {
  const headers = new Headers();

  for (const group of groups) {
    if (!group) continue;
    new Headers(group).forEach((value, key) => headers.set(key, value));
  }

  return headers;
}

export function json(
  payload: unknown,
  init: ResponseInit = {},
  origin = "*",
) {
  return Response.json(payload, {
    ...init,
    headers: mergeHeaders(jsonHeaders, corsHeaders(origin), init.headers),
  });
}

export function handleCors(req: Request, origin = "*") {
  if (req.method !== "OPTIONS") return null;

  return new Response(null, {
    status: 204,
    headers: corsHeaders(origin),
  });
}

export function withForwardHeaders(req: Request) {
  const headers = new Headers(req.headers);
  headers.set("x-forwarded-host", new URL(req.url).host);
  return headers;
}
