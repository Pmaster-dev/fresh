import { json, withForwardHeaders } from "./http.ts";

export async function proxyRequest(
  req: Request,
  upstreamBaseUrl: string | undefined,
  pathname: string,
  origin: string,
) {
  if (!upstreamBaseUrl) {
    return json(
      {
        error: "Service not configured",
        detail: "Set the upstream URL environment variable before deploying.",
      },
      { status: 503 },
      origin,
    );
  }

  const url = new URL(pathname, `${upstreamBaseUrl.replace(/\/$/, "")}/`);
  const incomingUrl = new URL(req.url);
  url.search = incomingUrl.search;

  try {
    const response = await fetch(url, {
      method: req.method,
      headers: withForwardHeaders(req),
      body: req.body,
      redirect: "follow",
    });

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers: response.headers,
    });
  } catch (_error) {
    return json(
      {
        error: "Upstream unavailable",
        detail: `Could not reach ${url.origin}.`,
      },
      { status: 502 },
      origin,
    );
  }
}
