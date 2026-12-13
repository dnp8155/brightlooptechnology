import { createFileRoute } from "@tanstack/react-router";
import { isRateLimited } from "@/lib/rate-limit.server";

export const Route = createFileRoute("/api/newsletter")({
  server: {
    handlers: {
      POST: async ({ request, context }) => {
        let email = "";
        try {
          const body = await request.json();
          email = String(body?.email || "").slice(0, 200).trim().toLowerCase();
        } catch {
          return Response.json({ ok: false }, { status: 400 });
        }

        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
          return Response.json({ ok: false }, { status: 400 });
        }

        if (isRateLimited(request, { limit: 6 })) {
          return Response.json({ ok: false }, { status: 429 });
        }

        console.info("Newsletter subscription:", { email, source: "site footer" });

        return Response.json({ ok: true });
      },
    },
  },
});