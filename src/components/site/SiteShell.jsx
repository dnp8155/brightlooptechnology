import contactHtml from "../../../site-content/contact.html?raw";
import StaticPage from "@/components/site/StaticPage";

// Reuse the site's own header, footer and scripts as the shell around new pages,
// so they look and behave like every other page without duplicating the markup.
const mainStart = contactHtml.indexOf("<main");
const mainEnd = contactHtml.indexOf("</main>") + "</main>".length;
const shellTop = contactHtml.slice(0, mainStart);
const shellBottom = contactHtml.slice(mainEnd);

export default function SiteShell({ children }) {
  return (
    <>
      <StaticPage html={shellTop} />
      {children}
      <StaticPage html={shellBottom} />
    </>
  );
}