/**
 * Dynamic Configuration & Universal Network Endpoint Resolver
 * Supports:
 * - Vercel Multi-Service Bindings (BACKEND_URL) at runtime in functions/SSR
 * - Client-side calls via Vercel service rewrites (/api/...)
 * - Local development (localhost:3000 -> localhost:8000)
 * - Custom domain or Cloud deployment
 */

export function getBackendUrl(): string {
  // 1. Server-side runtime (Node.js/Next.js functions) - injected by Vercel service binding
  if (process.env.BACKEND_URL) {
    return process.env.BACKEND_URL;
  }
  // 2. Client-side in browser
  if (typeof window !== "undefined") {
    if (process.env.NEXT_PUBLIC_BACKEND_URL) {
      return process.env.NEXT_PUBLIC_BACKEND_URL;
    }
    const { protocol, host, hostname, port } = window.location;
    // Standalone local dev where Next.js runs on 3000 and FastAPI on 8000
    if (port === "3000") {
      return `${protocol}//${hostname}:8000`;
    }
    // Shared domain deployment (e.g. Vercel services or vercel dev proxy)
    return `${protocol}//${host}`;
  }
  // 3. Server-side fallback for build/local dev
  return process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:8000";
}

export function getApiBaseUrl(): string {
  // 1. Server-side runtime - Vercel service binding
  if (process.env.BACKEND_URL) {
    return `${process.env.BACKEND_URL}/api/v1`;
  }
  // 2. Explicit public override if set
  if (process.env.NEXT_PUBLIC_API_URL) {
    return process.env.NEXT_PUBLIC_API_URL;
  }
  // 3. Client-side in browser
  if (typeof window !== "undefined") {
    const { port } = window.location;
    // Standalone local dev where Next.js runs on 3000 and FastAPI on 8000
    if (port === "3000") {
      return `${getBackendUrl()}/api/v1`;
    }
    // On Vercel / single domain, relative path routes via top-level rewrite /api/(.*)
    return "/api/v1";
  }
  return `${getBackendUrl()}/api/v1`;
}

export function getWebSocketUrl(): string {
  if (typeof window !== "undefined") {
    if (process.env.NEXT_PUBLIC_WS_URL) {
      return process.env.NEXT_PUBLIC_WS_URL;
    }
    const wsProtocol = window.location.protocol === "https:" ? "wss:" : "ws:";
    return `${wsProtocol}//${window.location.hostname}:8000/ws`;
  }
  return process.env.NEXT_PUBLIC_WS_URL || "ws://localhost:8000/ws";
}

