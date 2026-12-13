import { useEffect } from "react";
import { toast } from "sonner";

/**
 * The contact form markup is the original one; this only replaces the PHP
 * round trip with a request to the app's own endpoint and shows the same
 * success modal when the message was really delivered.
 */
export default function ContactFormEnhancer() {
  useEffect(() => {
    const form = document.querySelector(".brightloop-project-form");
    if (!form) return;

    const submitButton = form.querySelector("button[type='submit']");
    const modal = document.querySelector("[data-success-modal]");

    // A service picked on the services page arrives as ?service=… and starts the message.
    const service = new URLSearchParams(window.location.search).get("service");
    const message = form.querySelector("textarea[name='message']");
    if (service && message && !message.value) {
      message.value = `I am interested in ${service.slice(0, 120)}. `;
      message.dispatchEvent(new Event("input", { bubbles: true }));
    }

    const onSubmit = async (event) => {
      event.preventDefault();
      if (submitButton) submitButton.disabled = true;

      try {
        const response = await fetch("/api/contact", { method: "POST", body: new FormData(form) });
        if (response.ok) {
          form.reset();
          if (modal) {
            modal.classList.add("is-visible");
          } else {
            toast.success("Message sent! We'll get back to you shortly.");
          }
        } else if (response.status === 429) {
          toast.error("Too many requests. Please wait a few minutes and try again.");
        } else if (response.status === 400) {
          toast.error("Please check your name, email, and message and try again.");
        } else {
          toast.error("Unable to send message right now. Please try again later.");
        }
      } catch {
        toast.error("Network error. Please check your connection and try again.");
      } finally {
        if (submitButton) submitButton.disabled = false;
      }
    };

    form.addEventListener("submit", onSubmit);
    return () => form.removeEventListener("submit", onSubmit);
  }, []);

  return null;
}