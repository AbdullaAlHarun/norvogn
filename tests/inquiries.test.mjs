import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { randomUUID } from "node:crypto";
import test from "node:test";
import ts from "typescript";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

// Network is disabled for the entire test process, including the real Resend SDK.
const noNetwork = async () => { throw new Error("Network disabled in inquiry tests"); };
globalThis.fetch = noNetwork;

// Transpile the small server module graph in memory; no extra test dependency,
// generated source files, dotenv loading or changes to the Next.js build config.
function loadServer(entry, mocks = {}) {
  const cache = new Map();
  function load(file) {
    if (cache.has(file)) return cache.get(file).exports;
    const testModule = { exports: {} };
    cache.set(file, testModule);
    if (file.endsWith(".json")) testModule.exports = JSON.parse(readFileSync(file, "utf8"));
    else {
      const require = createRequire(file);
      const source = ts.transpileModule(readFileSync(file, "utf8"), {
        compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
      }).outputText;
      const resolve = (id) => {
        if (id === "server-only") return {};
        if (Object.hasOwn(mocks, id)) return mocks[id];
        if (id.startsWith("@/")) return load(`${path.resolve("src", id.slice(2))}.ts`);
        if (!id.startsWith(".")) return require(id);
        const target = path.resolve(path.dirname(file), id);
        return load(existsSync(target) ? target : `${target}.ts`);
      };
      new Function("require", "module", "exports", source)(resolve, testModule, testModule.exports);
    }
    return testModule.exports;
  }
  return load(path.resolve(`src/lib/inquiries/${entry}.ts`));
}

const contact = (overrides = {}) => ({
  locale: "en", submissionId: randomUUID(), website: "", fullName: "Test Operator",
  email: "operator@example.invalid", phone: "", message: "A mobile kitchen enquiry.", consent: true, ...overrides,
});
const quote = (overrides = {}) => ({
  locale: "nb", submissionId: randomUUID(), website: "", fullName: "Test Operator",
  email: "operator@example.invalid", phone: "", productType: "unsure", model: "", dimensions: "",
  equipment: [], concept: "", region: "", comments: "", company: "", privacy: true, ...overrides,
});
const request = (body, headers = {}) => new Request("https://norvogn.example/api/inquiries/contact", {
  method: "POST", headers: { origin: "https://norvogn.example", "content-type": "application/json", ...headers },
  body: typeof body === "string" ? body : JSON.stringify(body),
});

test("Cloudflare inquiry limiting shares the IP/domain bucket and fails closed", async () => {
  const { checkInquiryRateLimit } = loadServer("rate-limit");
  const keys = [];
  const binding = { limit: async ({ key }) => { keys.push(key); return { success: keys.length === 1 }; } };
  const contactRequest = new Request("https://norvogn.example/api/inquiries/contact", { headers: { "CF-Connecting-IP": "192.0.2.1", "X-Forwarded-For": "spoofed" } });
  const quoteRequest = new Request("https://norvogn.example/api/inquiries/quote", { headers: { "CF-Connecting-IP": "192.0.2.1", "X-Forwarded-For": "different" } });
  assert.equal(await checkInquiryRateLimit(contactRequest, binding), "allowed");
  assert.equal(await checkInquiryRateLimit(quoteRequest, binding), "limited");
  assert.deepEqual(keys, ["norvogn.example:192.0.2.1", "norvogn.example:192.0.2.1"]);
  assert.equal(await checkInquiryRateLimit(contactRequest), "unavailable");
  assert.equal(await checkInquiryRateLimit(contactRequest, { limit: async () => { throw Error("binding failure"); } }), "unavailable");
  const unidentified = [];
  await checkInquiryRateLimit(new Request("https://norvogn.example/api/inquiries/contact"), { limit: async ({ key }) => { unidentified.push(key); return { success: true }; } });
  assert.deepEqual(unidentified, ["norvogn.example:unidentified"]);
});

test("inquiry routes enforce platform protection before reaching delivery", async () => {
  let contextCalls = 0;
  let deliveryCalls = 0;
  let contextFailure = false;
  let binding;
  const { POST } = loadServer("../../app/api/inquiries/[kind]/route", {
    "@opennextjs/cloudflare": { getCloudflareContext: async () => {
      contextCalls++;
      if (contextFailure) throw Error("private platform error");
      return { env: { INQUIRY_RATE_LIMITER: binding } };
    } },
    "@/lib/inquiries/handler": { handleInquiry: async (_request, kind) => {
      deliveryCalls++;
      return Response.json({ ok: true, kind });
    } },
  });
  const invoke = (kind = "contact") => POST(request(contact()), { params: Promise.resolve({ kind }) });
  assert.equal((await invoke("unknown")).status, 404);
  assert.equal(contextCalls, 0);
  for (const failure of [false, true]) {
    contextFailure = failure;
    const unavailable = await invoke();
    assert.equal(unavailable.status, 503);
    assert.deepEqual(await unavailable.json(), { ok: false, code: "unavailable" });
    assert.equal(unavailable.headers.get("cache-control"), "no-store");
  }
  contextFailure = false;
  binding = { limit: async () => ({ success: false }) };
  const limited = await invoke("quote");
  assert.equal(limited.status, 429);
  assert.equal(limited.headers.get("retry-after"), "60");
  assert.equal(limited.headers.get("cache-control"), "no-store");
  assert.deepEqual(await limited.json(), { ok: false, code: "rateLimited" });
  assert.equal(deliveryCalls, 0);
  binding = { limit: async () => ({ success: true }) };
  for (const kind of ["contact", "quote"]) {
    const allowed = await invoke(kind);
    assert.equal(allowed.status, 200);
    assert.deepEqual(await allowed.json(), { ok: true, kind });
  }
  assert.equal(deliveryCalls, 2);
});

async function withEmailEnv(callback) {
  const values = {
    RESEND_API_KEY: "re_test_key_not_a_real_credential", EMAIL_FROM: "Norvogn AS <website@sender.example>",
    EMAIL_TO: "business@example.invalid", RESEND_DEBUG: "false", RESEND_BASE_URL: "https://untrusted.example",
  };
  const saved = Object.fromEntries(Object.keys(values).map((key) => [key, process.env[key]]));
  Object.assign(process.env, values);
  try { return await callback(); }
  finally {
    globalThis.fetch = noNetwork;
    for (const [key, value] of Object.entries(saved)) {
      if (value === undefined) delete process.env[key]; else process.env[key] = value;
    }
  }
}

test("both honeypots remain in the form but are hidden from browser autofill", () => {
  const file = path.resolve("src/components/forms/inquiry-controls.tsx");
  const compiled = ts.transpileModule(readFileSync(file, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX },
  }).outputText;
  const require = createRequire(file);
  const controlModule = { exports: {} };
  new Function("require", "module", "exports", compiled)((id) =>
    id === "next-intl" ? { useTranslations: () => (key) => key } : require(id),
  controlModule, controlModule.exports);
  for (const kind of ["contact", "quote"]) {
    const html = renderToStaticMarkup(createElement(controlModule.exports.InquiryHoneypot, { kind }));
    assert(html.includes('<div hidden="" aria-hidden="true">'));
    const input = html.match(/<input\b[^>]*>/)?.[0];
    assert(input);
    for (const attribute of [`id="${kind}-website"`, 'name="website"', 'type="text"', 'tabindex="-1"', 'autocomplete="off"']) {
      assert(input.toLowerCase().includes(attribute));
    }
    assert(!html.includes("disabled")); // Still submitted, so bots cannot bypass the server check.
  }
});

test("both inquiry kinds reject filled honeypots and accept empty traps in either locale", async () => {
  const { handleInquiry } = loadServer("handler");
  for (const [kind, fixture] of [["contact", contact], ["quote", quote]]) {
    for (const locale of ["nb", "en"]) {
      let calls = 0;
      const deliver = async () => { calls++; return { ok: true }; };
      const input = fixture({ locale, website: "autofilled@example.invalid" });
      const blocked = await handleInquiry(request(input), kind, deliver);
      assert.equal(blocked.status, 400);
      assert.deepEqual(await blocked.json(), { ok: false, code: "invalidRequest" });
      assert.equal(calls, 0);
      const accepted = await handleInquiry(request({ ...input, website: "" }), kind, deliver);
      assert.equal(accepted.status, 200);
      assert.deepEqual(await accepted.json(), { ok: true, reference: input.submissionId });
      assert.equal(calls, 1);
    }
  }
});

test("server validation preserves existing required/optional rules and rejects invalid input", () => {
  const { validateInquiry } = loadServer("validation");
  assert.equal(validateInquiry("contact", contact()).success, true);
  assert.equal(validateInquiry("quote", quote()).success, true);
  const optional = { locale: "en", submissionId: randomUUID(), fullName: "Test Operator", email: "operator@example.invalid", privacy: true };
  const minimal = validateInquiry("quote", optional);
  assert.equal(minimal.success, true);
  assert.equal(minimal.inquiry.data.productType, "unsure");
  assert.deepEqual(minimal.inquiry.data.equipment, []);
  for (const input of [contact({ fullName: "  " }), contact({ email: "bad" }), contact({ consent: false }),
    contact({ message: "\n " }), contact({ email: "user@example.com\r\nBcc: victim@example.com" }),
    contact({ fullName: "x".repeat(121) }), contact({ message: "x".repeat(3001) }),
    contact({ locale: "fr" }), contact({ submissionId: "invalid" }), contact({ unknown: "extra" })]) {
    assert.equal(validateInquiry("contact", input).success, false);
  }
  for (const input of [quote({ privacy: false }), quote({ privacy: "true" }), quote({ productType: "boat" }),
    quote({ equipment: ["unapproved"] }), quote({ equipment: ["water", "water"] }),
    quote({ comments: "x".repeat(3001) }), quote({ phone: "x".repeat(41) }), quote({ company: "x".repeat(161) })]) {
    assert.equal(validateInquiry("quote", input).success, false);
  }
  const errors = validateInquiry("contact", contact({ fullName: "", email: "bad" }));
  assert.deepEqual(errors.fieldErrors, { fullName: "required", email: "emailInvalid" });
});

test("templates escape untrusted HTML and include every field in both languages", () => {
  const { renderInquiryEmail } = loadServer("templates");
  const hostile = '<script>alert("x")</script> & <img src=x onerror=alert(1)>';
  for (const locale of ["nb", "en"]) {
    const c = renderInquiryEmail({ kind: "contact", data: contact({ locale, message: hostile }) });
    assert(!c.html.includes("<script>"));
    assert(!c.html.includes("<img src=x"));
    assert(c.html.includes("&lt;script&gt;"));
    assert(c.text.includes(hostile));
    assert(c.subject.includes(locale === "nb" ? "Ny kontakthenvendelse" : "New contact enquiry"));
    const data = quote({ locale, productType: "truck", model: "Model X", dimensions: "4 m", equipment: ["water", "branding"],
      concept: hostile, region: "Test region", comments: "Additional notes", phone: "+47 12345678", company: "Test company" });
    const q = renderInquiryEmail({ kind: "quote", data });
    for (const value of [data.model, data.dimensions, data.region, data.comments, data.phone, data.company, data.submissionId]) {
      assert(q.text.includes(value)); assert(q.html.includes(value));
    }
    assert(q.html.includes(locale === "nb" ? "Bekreftet" : "Confirmed"));
    assert(q.text.includes(locale === "nb" ? "Vasker og vannsystemer" : "Sinks and water systems"));
    assert(q.text.includes(locale === "nb" ? "Utvendig profilering" : "Exterior branding"));
    assert(q.html.includes("&lt;script&gt;"));
    assert(!q.html.includes("<script>"));
    assert(q.html.includes(`lang="${locale}"`));
  }
});

test("handler rejects cross-origin, honeypot, malformed, oversized and invalid requests before delivery", async () => {
  const { handleInquiry } = loadServer("handler");
  let calls = 0;
  const deliver = async () => { calls++; return { ok: true }; };
  const cases = [
    [request(contact(), { origin: "https://attacker.example" }), 403],
    [request(contact(), { "sec-fetch-site": "cross-site" }), 403],
    [request(contact(), { "content-type": "text/plain" }), 403],
    [request(contact(), { "content-encoding": "gzip" }), 403],
    [request("{broken"), 400],
    [request(contact({ website: "spam.example" })), 400],
    [request(contact({ email: "invalid" })), 422],
    [request("x".repeat(32769)), 413],
    [request(contact(), { "content-length": "999999" }), 413],
    [request("x".repeat(32769), { "content-length": "1" }), 413],
  ];
  for (const [req, status] of cases) {
    const response = await handleInquiry(req, "contact", deliver);
    assert.equal(response.status, status);
    assert.equal((await response.json()).ok, false);
    assert.equal(response.headers.get("cache-control"), "no-store");
  }
  assert.equal(calls, 0);
  // Actual bytes, not the Content-Length claim, bound streamed requests.
  const stream = new ReadableStream({ start(controller) {
    controller.enqueue(new Uint8Array(20000)); controller.enqueue(new Uint8Array(20000)); controller.close();
  } });
  const streamed = new Request("https://norvogn.example/api/inquiries/contact", { method: "POST", duplex: "half", body: stream,
    headers: { origin: "https://norvogn.example", "content-type": "application/json" } });
  assert.equal((await handleInquiry(streamed, "contact", deliver)).status, 413);
  assert.equal(calls, 0);
});

test("handler reports success only after acceptance and never returns private errors", async () => {
  const { handleInquiry } = loadServer("handler");
  const input = contact();
  const success = await handleInquiry(request(input), "contact", async () => ({ ok: true }));
  assert.deepEqual(await success.json(), { ok: true, reference: input.submissionId });
  for (const code of ["unavailable", "failed", "conflict", "rateLimited"]) {
    const response = await handleInquiry(request(input), "contact", async () => ({ ok: false, code }));
    assert.equal(response.status, code === "rateLimited" ? 429 : code === "conflict" ? 409 : 503);
    assert.deepEqual(await response.json(), { ok: false, code });
    if (code === "rateLimited") assert.equal(response.headers.get("retry-after"), "60");
  }
  const thrown = await handleInquiry(request(input), "contact", async () => { throw new Error("private detail"); });
  assert.equal(thrown.status, 503);
  assert.equal((await thrown.text()).includes("private detail"), false);
});

test("email service is lazy, fails safely without config, and disables SDK debug logging", async () => {
  await withEmailEnv(async () => {
    delete process.env.RESEND_API_KEY;
    const { sendInquiry } = loadServer("email");
    assert.deepEqual(await sendInquiry({ kind: "contact", data: contact() }), { ok: false, code: "unavailable" });
    process.env.RESEND_API_KEY = "re_test_key_not_a_real_credential";
    process.env.RESEND_DEBUG = "true";
    assert.deepEqual(await sendInquiry({ kind: "contact", data: contact() }), { ok: false, code: "unavailable" });
    process.env.RESEND_DEBUG = "false";
    process.env.EMAIL_FROM = "Sender\r\nBcc: bad@example.invalid";
    assert.deepEqual(await sendInquiry({ kind: "contact", data: contact() }), { ok: false, code: "unavailable" });
  });
});

test("official SDK sends one business email with safe headers, bounded timeout and stable retry keys", async () => {
  await withEmailEnv(async () => {
    const calls = [];
    globalThis.fetch = async (url, options) => {
      calls.push({ url, options, body: JSON.parse(options.body) });
      return Response.json({ id: "test-email-id" });
    };
    const { sendInquiry } = loadServer("email");
    const input = { kind: "contact", data: contact() };
    assert.deepEqual(await sendInquiry(input), { ok: true });
    assert.deepEqual(await sendInquiry(input), { ok: true });
    assert.equal(calls.length, 2); // Two attempts, one stable provider idempotency key.
    for (const call of calls) {
      assert.equal(call.url, "https://api.resend.com/emails");
      assert.equal(call.body.from, "Norvogn AS <website@sender.example>");
      assert.deepEqual(call.body.to, ["business@example.invalid"]);
      assert.equal(call.body.reply_to, input.data.email);
      assert(call.body.text && call.body.html);
      assert(call.options.signal instanceof AbortSignal);
      assert.equal(new Headers(call.options.headers).get("idempotency-key"), `norvogn/contact/${input.data.submissionId}`);
    }
    assert.equal(JSON.stringify(calls[0].body), JSON.stringify(calls[1].body));
  });
});

test("provider errors and network timeouts never become a success or expose provider messages", async () => {
  await withEmailEnv(async () => {
    const { sendInquiry } = loadServer("email");
    const input = { kind: "quote", data: quote() };
    for (const [name, expected] of [["rate_limit_exceeded", "rateLimited"], ["concurrent_idempotent_requests", "rateLimited"],
      ["invalid_idempotent_request", "conflict"], ["validation_error", "failed"]]) {
      globalThis.fetch = async () => Response.json({ name, message: "private provider error", statusCode: 409 }, { status: 409 });
      assert.deepEqual(await sendInquiry(input), { ok: false, code: expected });
    }
    globalThis.fetch = noNetwork;
    assert.deepEqual(await sendInquiry(input), { ok: false, code: "failed" });
    globalThis.fetch = async () => Response.json({});
    assert.deepEqual(await sendInquiry(input), { ok: false, code: "failed" });
  });
});
