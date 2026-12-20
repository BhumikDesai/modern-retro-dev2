import { createServer } from "node:http";

const port = Number(process.env["PORT"] ?? 3001);
const host = process.env["HOST"] ?? "127.0.0.1";
const frontendOrigin = process.env["FRONTEND_ORIGIN"] ?? "http://localhost:8080";
const maxBodyBytes = 12 * 1024;

function sendJson(response, status, payload) {
  response.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
  });
  response.end(JSON.stringify(payload));
}

function setCors(request, response) {
  const origin = request.headers.origin;
  if (origin && origin !== frontendOrigin) return false;

  response.setHeader("vary", "Origin");
  response.setHeader("access-control-allow-origin", frontendOrigin);
  response.setHeader("access-control-allow-methods", "GET, POST, OPTIONS");
  response.setHeader("access-control-allow-headers", "Content-Type");
  return true;
}

async function readJson(request) {
  const chunks = [];
  let size = 0;

  for await (const chunk of request) {
    const buffer = Buffer.from(chunk);
    size += buffer.byteLength;
    if (size > maxBodyBytes) {
      const error = new Error("Request body is too large.");
      error.statusCode = 413;
      throw error;
    }
    chunks.push(buffer);
  }

  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    const error = new Error("Send a valid JSON request body.");
    error.statusCode = 400;
    throw error;
  }
}

function validateContact(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) return null;
  if (typeof body.website === "string" && body.website.trim()) return null;

  const fields = [
    ["name", 1, 80],
    ["email", 3, 254],
    ["subject", 1, 160],
    ["message", 1, 5000],
  ];

  const contact = {};
  for (const [key, min, max] of fields) {
    const value = body[key];
    if (typeof value !== "string") return null;
    const trimmed = value.trim();
    if (trimmed.length < min || trimmed.length > max) return null;
    contact[key] = trimmed;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email)) return null;
  return contact;
}

async function saveContactMessage(_contact) {
  // TODO: Connect MongoDB and insert the validated message here.
  // Add server-side spam protection before enabling public database writes.
  return false;
}

async function handleRequest(request, response) {
  if (!setCors(request, response)) {
    sendJson(response, 403, { error: "This website origin is not allowed." });
    return;
  }

  if (request.method === "OPTIONS") {
    response.writeHead(204);
    response.end();
    return;
  }

  const url = new URL(request.url ?? "/", "http://localhost");
  if (request.method === "GET" && url.pathname === "/api/health") {
    sendJson(response, 200, {
      status: "ok",
      service: "portfolio-contact-api",
      storage: "not-connected",
    });
    return;
  }

  if (request.method !== "POST" || url.pathname !== "/api/contact") {
    sendJson(response, 404, { error: "Not found." });
    return;
  }

  if (!request.headers["content-type"]?.includes("application/json")) {
    sendJson(response, 415, { error: "Use Content-Type: application/json." });
    return;
  }

  const contact = validateContact(await readJson(request));
  if (!contact) {
    sendJson(response, 400, { error: "Check the contact fields and try again." });
    return;
  }

  if (!(await saveContactMessage(contact))) {
    sendJson(response, 503, {
      error: "Contact storage is not connected yet. Add the MongoDB insert in saveContactMessage().",
    });
    return;
  }

  sendJson(response, 201, { ok: true });
}

const server = createServer((request, response) => {
  void handleRequest(request, response).catch((error) => {
    const status = Number.isInteger(error.statusCode) ? error.statusCode : 500;
    const message = status === 500 ? "The request could not be processed." : error.message;
    sendJson(response, status, { error: message });
  });
});

server.listen(port, host, () => {
  console.log(`Portfolio contact API listening on http://${host}:${port}`);
});