/**
 * Stage 1 — Priority Inbox
 * Returns the top N unread notifications, sorted by:
 *   1. Type weight  : Placement (3) > Result (2) > Event (1)
 *   2. Recency      : newer Timestamp first
 *
 * Run: npm run stage1
 * Token: provide via BEARER_TOKEN env var, OR put it in token.txt
 *        in this folder (one line, no spaces).
 */

import fs from "fs";
import path from "path";
import { Log, setAuthToken } from "logging-middleware";

const NOTIFICATIONS_API = "http://20.207.122.201/evaluation-service/notifications";
const TOP_N = 10;

const TYPE_WEIGHT = { Placement: 3, Result: 2, Event: 1 };

function score(n) {
  const w = TYPE_WEIGHT[n.Type] ?? 0;
  const ts = new Date(n.Timestamp).getTime();
  return w * 1e15 + ts;
}

class MinHeap {
  constructor() { this.data = []; }
  size() { return this.data.length; }
  peek() { return this.data[0]; }
  push(item) { this.data.push(item); this._siftUp(this.data.length - 1); }
  pop() {
    const top = this.data[0];
    const last = this.data.pop();
    if (this.data.length) { this.data[0] = last; this._siftDown(0); }
    return top;
  }
  _siftUp(i) {
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.data[p].score > this.data[i].score) {
        [this.data[p], this.data[i]] = [this.data[i], this.data[p]];
        i = p;
      } else break;
    }
  }
  _siftDown(i) {
    const n = this.data.length;
    while (true) {
      let s = i;
      const l = 2 * i + 1, r = 2 * i + 2;
      if (l < n && this.data[l].score < this.data[s].score) s = l;
      if (r < n && this.data[r].score < this.data[s].score) s = r;
      if (s === i) break;
      [this.data[s], this.data[i]] = [this.data[i], this.data[s]];
      i = s;
    }
  }
}

export function topNUnread(notifications, n = TOP_N, readSet = new Set()) {
  const heap = new MinHeap();
  for (const note of notifications) {
    if (readSet.has(note.ID)) continue;
    const entry = { score: score(note), note };
    if (heap.size() < n) heap.push(entry);
    else if (entry.score > heap.peek().score) { heap.pop(); heap.push(entry); }
  }
  const out = [];
  while (heap.size()) out.push(heap.pop().note);
  return out.reverse();
}

function loadToken() {
  if (process.env.BEARER_TOKEN) return process.env.BEARER_TOKEN.trim();
  try {
    const p = path.join(process.cwd(), "token.txt");
    return fs.readFileSync(p, "utf8").trim();
  } catch {
    return null;
  }
}

async function main() {
  const TOKEN = loadToken();
  if (!TOKEN) {
    console.error("\nERROR: No token found.");
    console.error("Either set BEARER_TOKEN env var, or create token.txt");
    console.error("in the notification_app_be folder with your token.\n");
    process.exit(1);
  }

  console.log(`Token loaded (${TOKEN.length} chars). Fetching notifications...\n`);

  setAuthToken(TOKEN);
  await Log("backend", "info", "service", "fetching notifications for priority inbox");

  let notifications = [];
  try {
    const res = await fetch(NOTIFICATIONS_API, {
      headers: { Authorization: `Bearer ${TOKEN}` }
    });
    if (!res.ok) {
      console.error(`API returned HTTP ${res.status}`);
      const text = await res.text();
      console.error("Body:", text);
      await Log("backend", "error", "service", `notifications API returned ${res.status}`);
      process.exit(1);
    }
    const data = await res.json();
    notifications = data.notifications ?? [];
  } catch (err) {
    console.error("Fetch failed:", err.message);
    await Log("backend", "fatal", "service", `notifications fetch failed: ${err.message}`);
    process.exit(1);
  }

  await Log("backend", "info", "domain",
    `received ${notifications.length} notifications, computing top ${TOP_N}`);

  console.log(`Received ${notifications.length} notifications.\n`);

  const top = topNUnread(notifications, TOP_N);

  console.log(`Top ${TOP_N} priority unread notifications:\n`);
  console.log("=".repeat(80));
  top.forEach((n, i) => {
    console.log(
      `${String(i + 1).padStart(2)}. [${n.Type.padEnd(9)}] ` +
      `${n.Timestamp}  —  ${n.Message}`
    );
  });
  console.log("=".repeat(80));

  await Log("backend", "info", "domain",
    `top ${top.length} notifications computed successfully`);
}

main().catch(err => {
  console.error("Fatal error:", err);
  process.exit(1);
});