// src/api/projectsApi.js

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || "http://129.121.187.55:5000"
).replace(/\/+$/, "");

async function requestJson(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      Accept: "application/json",
      ...options.headers,
    },
    ...options,
  });

  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try {
      const errBody = await response.json();
      if (errBody?.message) {
        message = errBody.message;
      }
    } catch {
      // Ignore non-JSON error responses
    }
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }

  return response.json();
}

export async function listProjects(signal) {
  const payload = await requestJson("/api/projects", { signal });
  const items = Array.isArray(payload) ? payload : payload?.data || [];

  return [...items].sort((a, b) => (a.position ?? 0) - (b.position ?? 0));
}

export async function getProjectBySlug(slug, signal) {
  const payload = await requestJson(
    `/api/projects/slug/${encodeURIComponent(slug)}`,
    { signal },
  );

  return payload?.data ?? payload;
}

