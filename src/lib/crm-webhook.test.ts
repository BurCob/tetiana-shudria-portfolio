import assert from "node:assert/strict";
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { afterEach, describe, it } from "node:test";
import {
  collectUtm,
  forwardInquiryToCrm,
  isCrmWebhookConfigured,
  resolvePageUrl,
} from "./crm-webhook.ts";

const ORIGINAL_URL = process.env.CRM_WEBHOOK_URL;
const ORIGINAL_TOKEN = process.env.CRM_WEBHOOK_TOKEN;

afterEach(() => {
  if (ORIGINAL_URL === undefined) {
    delete process.env.CRM_WEBHOOK_URL;
  } else {
    process.env.CRM_WEBHOOK_URL = ORIGINAL_URL;
  }

  if (ORIGINAL_TOKEN === undefined) {
    delete process.env.CRM_WEBHOOK_TOKEN;
  } else {
    process.env.CRM_WEBHOOK_TOKEN = ORIGINAL_TOKEN;
  }
});

function listen(
  handler: (req: IncomingMessage, res: ServerResponse) => void
) {
  const server = createServer(handler);

  return new Promise<{
    url: string;
    close: () => Promise<void>;
  }>((resolve, reject) => {
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      if (!address || typeof address === "string") {
        reject(new Error("Failed to bind test server"));
        return;
      }

      resolve({
        url: `http://127.0.0.1:${address.port}/api/crm/inbound/test-source`,
        close: () =>
          new Promise((closeResolve, closeReject) => {
            server.close((error) => {
              if (error) closeReject(error);
              else closeResolve();
            });
          }),
      });
    });
  });
}

describe("CRM webhook helpers", () => {
  it("requires both CRM env vars", () => {
    delete process.env.CRM_WEBHOOK_URL;
    delete process.env.CRM_WEBHOOK_TOKEN;
    assert.equal(isCrmWebhookConfigured(), false);

    process.env.CRM_WEBHOOK_URL = "https://kanban.burcob.online/api/crm/inbound/x";
    assert.equal(isCrmWebhookConfigured(), false);

    process.env.CRM_WEBHOOK_TOKEN = "crm_test_token";
    assert.equal(isCrmWebhookConfigured(), true);
  });

  it("prefers payload pageUrl and falls back to Referer", () => {
    assert.equal(
      resolvePageUrl("https://example.com/en", "https://example.com/"),
      "https://example.com/en"
    );
    assert.equal(
      resolvePageUrl("not-a-url", "https://example.com/?utm_source=google"),
      "https://example.com/?utm_source=google"
    );
    assert.equal(resolvePageUrl("javascript:alert(1)", null), undefined);
  });

  it("collects utm from payload, utm_* keys, and page query", () => {
    assert.deepEqual(
      collectUtm(
        {
          utm: { utm_source: "newsletter" },
          utm_medium: "email",
        },
        "https://example.com/?utm_campaign=spring&utm_source=ignored"
      ),
      {
        utm_source: "newsletter",
        utm_medium: "email",
        utm_campaign: "spring",
      }
    );
  });
});

describe("forwardInquiryToCrm", () => {
  it("skips forwarding when CRM env vars are missing", async () => {
    delete process.env.CRM_WEBHOOK_URL;
    delete process.env.CRM_WEBHOOK_TOKEN;

    const sent = await forwardInquiryToCrm({
      name: "Tetiana",
      email: "hello@example.com",
      message: "Hello",
    });

    assert.equal(sent, false);
  });

  it("posts mapped JSON with bearer auth and treats HTTP 201 as success", async () => {
    let receivedAuth = "";
    let receivedBody: Record<string, unknown> | undefined;

    const server = await listen((req, res) => {
      receivedAuth = String(req.headers.authorization || "");
      const chunks: Buffer[] = [];
      req.on("data", (chunk) => chunks.push(chunk as Buffer));
      req.on("end", () => {
        receivedBody = JSON.parse(Buffer.concat(chunks).toString("utf8"));
        res.writeHead(201, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ data: { id: "LEAD_1" }, error: null }));
      });
    });

    process.env.CRM_WEBHOOK_URL = server.url;
    process.env.CRM_WEBHOOK_TOKEN = "crm_secret_token";

    try {
      const sent = await forwardInquiryToCrm({
        name: "Олена",
        email: "olena@example.com",
        phone: "380501112233",
        message: "Потрібен сайт",
        pageUrl: "https://tetiana-shudria-portfolio.burcob.online/",
        utm: { utm_source: "google" },
        fields: { locale: "uk", project: "website" },
      });

      assert.equal(sent, true);
      assert.equal(receivedAuth, "Bearer crm_secret_token");
      assert.deepEqual(receivedBody, {
        name: "Олена",
        email: "olena@example.com",
        phone: "380501112233",
        message: "Потрібен сайт",
        pageUrl: "https://tetiana-shudria-portfolio.burcob.online/",
        utm: { utm_source: "google" },
        fields: { locale: "uk", project: "website" },
      });
    } finally {
      await server.close();
    }
  });

  it("returns false on non-201 responses without throwing", async () => {
    const server = await listen((_req, res) => {
      res.writeHead(500);
      res.end("nope");
    });

    process.env.CRM_WEBHOOK_URL = server.url;
    process.env.CRM_WEBHOOK_TOKEN = "crm_secret_token";

    try {
      const sent = await forwardInquiryToCrm({
        name: "Tetiana",
        email: "",
        message: "Hello",
      });
      assert.equal(sent, false);
    } finally {
      await server.close();
    }
  });

  it("times out after about 7 seconds", async () => {
    const server = await listen((_req, res) => {
      setTimeout(() => {
        res.writeHead(201, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ data: { id: "LATE" }, error: null }));
      }, 9000);
    });

    process.env.CRM_WEBHOOK_URL = server.url;
    process.env.CRM_WEBHOOK_TOKEN = "crm_secret_token";

    const started = Date.now();

    try {
      const sent = await forwardInquiryToCrm({
        name: "Tetiana",
        email: "",
        message: "Hello",
      });
      const elapsed = Date.now() - started;

      assert.equal(sent, false);
      assert.ok(elapsed >= 6500, `timed out too quickly: ${elapsed}ms`);
      assert.ok(elapsed < 8500, `timed out too slowly: ${elapsed}ms`);
    } finally {
      await server.close();
    }
  });
});
