import { Log } from "logging-middleware";

// In dev (localhost), use a relative URL so CRA's proxy handles it.
// In production, you'd put the real backend URL here.
const BASE = "/evaluation-service";
const TOKEN = process.env.REACT_APP_BEARER_TOKEN || "";

export async function fetchNotifications({ limit, page, notification_type } = {}) {
  const params = new URLSearchParams();
  if (limit != null) params.set("limit", limit);
  if (page != null) params.set("page", page);
  if (notification_type) params.set("notification_type", notification_type);

  const url = `${BASE}/notifications${params.toString() ? `?${params}` : ""}`;
  await Log("frontend", "info", "api", `GET ${url}`);

  try {
    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${TOKEN}` }
    });
    if (!res.ok) {
      await Log("frontend", "error", "api", `notifications fetch failed: ${res.status}`);
      throw new Error(`HTTP ${res.status}`);
    }
    const data = await res.json();
    await Log("frontend", "info", "api", `notifications fetched: ${(data.notifications || []).length}`);
    return data.notifications || [];
  } catch (err) {
    await Log("frontend", "error", "api", `notifications request error: ${err.message}`);
    throw err;
  }
}