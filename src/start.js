import { createMiddleware, createStart } from "@tanstack/react-start";

const securityHeadersMiddleware = createMiddleware().server(async ({ next }) => {
  const result = await next();
  if (result?.response?.headers) {
    result.response.headers.set("X-Content-Type-Options", "nosniff");
    result.response.headers.set("X-Frame-Options", "SAMEORIGIN");
    result.response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
    result.response.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  }
  return result;
});

export const startInstance = createStart(() => ({
  requestMiddleware: [securityHeadersMiddleware],
}));
