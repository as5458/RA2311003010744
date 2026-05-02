export type Stack = "backend" | "frontend";
export type Level = "debug" | "info" | "warn" | "error" | "fatal";

export type BackendPackage =
  | "cache" | "controller" | "cron_job" | "db" | "domain"
  | "handler" | "repository" | "route" | "service";

export type FrontendPackage =
  | "api" | "component" | "hook" | "page" | "state" | "style";

export type CommonPackage = "auth" | "config" | "middleware" | "utils";

export type PackageName = BackendPackage | FrontendPackage | CommonPackage;

// In a browser, use a relative URL so the dev-server proxy handles CORS.
// In Node (no `window`), use the absolute URL.
const isBrowser = typeof window !== "undefined";
const LOG_API_URL = isBrowser
  ? "/evaluation-service/logs"
  : "http://20.207.122.201/evaluation-service/logs";

let AUTH_TOKEN: string | null = null;

export function setAuthToken(token: string): void {
  AUTH_TOKEN = token;
}

export function clearAuthToken(): void {
  AUTH_TOKEN = null;
}

export interface LogResponse {
  logID?: string;
  message?: string;
  error?: string;
}

export async function Log(
  stack: Stack,
  level: Level,
  packageName: PackageName,
  message: string
): Promise<LogResponse> {
  const body = { stack, level, package: packageName, message };
  try {
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    if (AUTH_TOKEN) headers["Authorization"] = `Bearer ${AUTH_TOKEN}`;
    const res = await fetch(LOG_API_URL, {
      method: "POST",
      headers,
      body: JSON.stringify(body)
    });
    if (!res.ok) return { error: `Log API responded with status ${res.status}` };
    return (await res.json()) as LogResponse;
  } catch (err) {
    return { error: (err as Error).message };
  }
}