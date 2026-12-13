import { createFileRoute } from "@tanstack/react-router";
import { isRateLimited } from "@/lib/rate-limit.server";

// Project requests are mailed to the app's own admin account, which is always deliverable.
const LEAD_ROLE = "admin";

const text = (form, key, max) => String(form.get(key) || "").slice(0, max).trim();

export const Route = createFileRoute("/api/contact")({
  server: {
    handlers: {
      POST: async ({ request, context }) => {
        const contentType = request.headers.get("content-type") || "";
        const json = contentType.includes("application/json") ? await request.json() : null;
        const form = json ? { get: (key) => json[key] } : await request.formData();

        // Honeypot field filled in by bots: pretend it went through, send nothing.
        if (text(form, "company_website", 100)) return Response.json({ ok: true });

        // Same sender hammering the form gets a plain refusal instead of a mailbox full of mail.
        if (isRateLimited(request, { limit: 4 })) {
          return Response.json({ ok: false, error: "rate_limited" }, { status: 429 });
        }

        const name = text(form, "name", 100);
        const email = text(form, "email", 200);
        const phone = text(form, "phone", 40);
        const message = text(form, "message", 2000);

        if (!name || !message || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
          return Response.json({ ok: false }, { status: 400 });
        }

        const lines = [
          `Name: ${name}`,
          `Email: ${email}`,
          `Phone: ${phone || "-"}`,
          `Project type: ${text(form, "project_type", 40) || "-"}`,
          `Budget: ${text(form, "budget", 40) || "-"}`,
          `Timeline: ${text(form, "timeline", 40) || "-"}`,
          "",
          message,
        ];

        const payload = {
          name,
          email,
          phone: phone || "-",
          project_type: text(form, "project_type", 40) || "-",
          budget: text(form, "budget", 40) || "-",
          timeline: text(form, "timeline", 40) || "-",
          message,
          body: lines.join("\n"),
        };

        const webhookUrl = process.env.BRIGHTOS_WEBHOOK_URL;
        if (webhookUrl) {
          const headers = { "Content-Type": "application/json" };
          if (process.env.BRIGHTOS_WEBHOOK_SECRET) {
            headers["x-brightloop-secret"] = process.env.BRIGHTOS_WEBHOOK_SECRET;
          }
          const webhookRes = await fetch(webhookUrl, {
            method: "POST",
            headers,
            body: JSON.stringify(payload),
          });
          if (!webhookRes.ok) {
            console.error("BrightOS webhook failed:", webhookRes.status);
            return Response.json({ ok: false }, { status: 502 });
          }
        } else {
          console.info("Contact form submission:", payload);
        }

        return Response.json({ ok: true });
      },
    },
  },
});