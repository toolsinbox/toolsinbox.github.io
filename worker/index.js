const REPOS = {
  typomm: "imredcat/Typomm",
  snagmedia: "imredcat/SnagMedia"
};

const ALLOWED_LABELS = new Set(["bug", "enhancement", "feedback"]);
const ALLOWED_ORIGIN = "https://toolsinbox.github.io";

function corsHeaders(origin) {
  const allow = origin === ALLOWED_ORIGIN ? origin : ALLOWED_ORIGIN;
  return {
    "Access-Control-Allow-Origin": allow,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
  };
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const headers = corsHeaders(origin);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers });
    }

    if (request.method !== "POST") {
      return Response.json({ error: "Method not allowed" }, { status: 405, headers });
    }

    if (!env.GITHUB_TOKEN) {
      return Response.json({ error: "Server token not configured" }, { status: 500, headers });
    }

    let payload;
    try {
      payload = await request.json();
    } catch {
      return Response.json({ error: "Invalid JSON" }, { status: 400, headers });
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
