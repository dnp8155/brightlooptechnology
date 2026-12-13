import { useEffect } from "react";

const ROW_SELECTOR =
  ".brightloop-services-page .service-map-list > div, .brightloop-services-page .service-ext-list > div";

/**
 * Every service row on the services page looks clickable, so it now is: a link
 * covering the row opens the contact form with that service already named.
 */
export default function ServiceItemLinks() {
  useEffect(() => {
    const rows = document.querySelectorAll(ROW_SELECTOR);

    rows.forEach((row) => {
      if (row.querySelector(".service-item-hit")) return;
      const name = row.querySelector("strong")?.textContent?.trim();
      if (!name) return;

      row.classList.add("service-item-clickable");

      const link = document.createElement("a");
      link.className = "service-item-hit";
      link.href = `/contact?service=${encodeURIComponent(name)}`;
      link.setAttribute("aria-label", `Talk to us about ${name}`);
      row.appendChild(link);
    });
  }, []);

  return null;
}