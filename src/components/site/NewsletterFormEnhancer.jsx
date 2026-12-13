import { useEffect } from "react";

/**
 * The footer newsletter form is part of the original markup; this saves the
 * address through the app's own endpoint and reports the result in place.
 */
export default function NewsletterFormEnhancer() {
  useEffect(() => {
    const form = document.querySelector(".te-subscribe-form-widget form");
    if (!form || form.dataset.newsletterReady) return;
    form.dataset.newsletterReady = "true";

    const input = form.querySelector("input[type='email']");
    const button = form.querySelector("button[type='submit']");
    let response = null;

    const show = (message, state) => {
      if (!response) {
        response = document.createElement("div");
        response.className = "mc4wp-response";
        form.insertAdjacentElement("afterend", response);
      }
      response.innerHTML = `<p class="mc4wp-alert mc4wp-${state}">${message}</p>`;
    };

    const onSubmit = async (event) => {
      event.preventDefault();
      const email = (input?.value || "").trim();
      if (!email) {
        show("Please enter your email address.", "error");
        return;
      }
      if (button) button.disabled = true;
      try {
        const result = await fetch("/api/newsletter", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        });
        if (result.ok) {
          form.reset();
          show("Thanks for subscribing. Practical updates coming your way.", "success");
        } else if (result.status === 429) {
          show("Too many requests. Please try again in a few minutes.", "error");
        } else {
          show("Please enter a valid email address.", "error");
        }
      } catch {
        show("Something went wrong. Please try again.", "error");
      } finally {
        if (button) button.disabled = false;
      }
    };

    form.addEventListener("submit", onSubmit);
    return () => form.removeEventListener("submit", onSubmit);
  }, []);

  return null;
}