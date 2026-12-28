const REPOS = {
  typomm: "imredcat/Typomm",
  snagmedia: "imredcat/SnagMedia"
};

const ALLOWED_LABELS = new Set(["bug", "enhancement", "feedback"]);
const ALLOWED_ORIGIN = "https://toolsinbox.github.io";
const EXPECTED_HOSTNAME = "toolsinbox.github.io";
const EXPECTED_ACTION = "feedback";
const RATE_LIMIT_WINDOW_SEC = 60;
const RATE_LIMIT_MAX = 3;

function corsHeaders() {
  return {
    "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
  };
}

async function checkRateLimit(clientIp) {
  const cache = caches.default;
  const key = new Request(`https://rate-limit.internal/feedback/${encodeURIComponent(clientIp)}`);
  const cached = await cache.match(key);
  let count = 0;
  if (cached) {
    count = Number(await cached.text()) || 0;
  }
  if (count >= RATE_LIMIT_MAX) {
    return false;
  }
  const nextRes = new Response(String(count + 1), {
    headers: {
      "Cache-Control": `public, max-age=${RATE_LIMIT_WINDOW_SEC}`
    }
  });
  await cache.put(key, nextRes);
  return true;
}

async function verifyTurnstile(secret, token, clientIp) {
  if (typeof token !== "string" || token.length === 0 || token.length > 2048) {
    return false;
  }
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      signal: AbortSignal.timeout(10_000),
      body: new URLSearchParams({
        secret,
        response: token,
        remoteip: clientIp
      })
    });
    if (!res.ok) return false;
    const result = await res.json();
    return (
      result.success === true &&
      result.action === EXPECTED_ACTION &&
      result.hostname === EXPECTED_HOSTNAME
    );
  } catch {
    return false;
  }
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const headers = corsHeaders();

    if (origin !== ALLOWED_ORIGIN) {
      return Response.json({ error: "Forbidden origin" }, { status: 403, headers });
    }

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers });
    }

    if (request.method !== "POST") {
      return Response.json({ error: "Method not allowed" }, { status: 405, headers });
    }

    if (!env.GITHUB_TOKEN || !env.TURNSTILE_SECRET) {
      return Response.json({ error: "Server secrets not configured" }, { status: 500, headers });
    }

    const clientIp = request.headers.get("CF-Connecting-IP") || "unknown";
    const withinLimit = await checkRateLimit(clientIp);
    if (!withinLimit) {
      return Response.json(
        { error: "Too many requests" },
        { status: 429, headers: { ...headers, "Retry-After": String(RATE_LIMIT_WINDOW_SEC) } }
      );
    }

    let payload;
    try {
      payload = await request.json();
    } catch {
      return Response.json({ error: "Invalid JSON" }, { status: 400, headers });
    }

    const turnstileOk = await verifyTurnstile(env.TURNSTILE_SECRET, payload.turnstileToken, clientIp);
    if (!turnstileOk) {
      return Response.json({ error: "Bot verification failed" }, { status: 403, headers });
    }

    const repo = REPOS[payload.app];
    const title = typeof payload.title === "string" ? payload.title.trim().slice(0, 200) : "";
    const body = typeof payload.body === "string" ? payload.body.trim().slice(0, 10000) : "";
    const label = ALLOWED_LABELS.has(payload.type) ? payload.type : "feedback";

    if (!repo || !title || !body) {
      return Response.json({ error: "Missing required fields" }, { status: 400, headers });
    }

    const ghRes = await fetch(`https://api.github.com/repos/${repo}/issues`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.GITHUB_TOKEN}`,
        Accept: "application/vnd.github+json",
        "User-Agent": "ToolsInbox-Feedback-Worker",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        title,
        body,
        labels: [label]
      })
    });

    if (!ghRes.ok) {
      return Response.json({ error: "GitHub API error" }, { status: 502, headers });
    }

    const issue = await ghRes.json();
    return Response.json(
      { number: issue.number, html_url: issue.html_url },
      { status: 201, headers }
    );
  }
};
