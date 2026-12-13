import { renderSiteHtml } from "@/lib/siteContent";
import NewsletterFormEnhancer from "@/components/site/NewsletterFormEnhancer";
import LottieIconEnhancer from "@/components/site/LottieIconEnhancer";
import LucideIconEnhancer from "@/components/site/LucideIconEnhancer";

/**
 * Renders a page's original markup exactly as it was authored, so the design
 * stays pixel-identical. The site's own CSS and jQuery plugins take over from here.
 */
export default function StaticPage({ html }) {
  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: renderSiteHtml(html) }} />
      <NewsletterFormEnhancer />
      <LottieIconEnhancer />
      <LucideIconEnhancer />
    </>
  );
}