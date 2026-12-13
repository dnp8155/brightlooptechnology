import { HeadContent, Outlet, Scripts, createRootRoute } from "@tanstack/react-router";
import { DefaultCatchBoundary } from "@/components/DefaultCatchBoundary";
import StaticPage from "@/components/site/StaticPage";
import notFoundHtml from "../../site-content/notfound.html?raw";
import { Toaster } from "@/components/ui/sonner";
import appCss from "@/index.css?url";
import { organizationSchema } from "@/lib/seo";

const siteDescription =
  "BrightLoop Technology builds websites, apps, automation systems, digital marketing campaigns, and growth-ready technology for modern businesses.";

// The site's own stylesheet stack, loaded in the same order as the original document.
const siteStyles = [
  "css/bootstrap.min.css",
  "css/fontawesome.min.css",
  "css/magnific-popup.css",
  "css/slick.css",
  "css/meanmenu.css",
  "css/nice-select.css",
  "css/animate.css",
  "css/style.css?v=2",
  "css/remote-image-fit.css",
  "css/brightloop-hero.css",
  "css/brightloop-partner-strip.css?v=3",
  "css/brightloop-cta.css",
  "css/brightloop-services-home.css",
  "css/brightloop-about-footer.css",
  "css/brightloop-faq.css",
  "css/brightloop-testimonials.css",
  "css/brightloop-work.css",
  "css/brightloop-insights.css",
  "css/brightloop-team.css",
  "css/brightloop-proof.css",
  "css/brightloop-contact.css?v=6",
  "css/brightloop-sticky-header.css?v=4",
  "css/brightloop-services-page.css",
  "css/brightloop-service-os.css",
  "css/brightloop-about-page.css",
  "css/brightloop-typography.css?v=4",
  "css/brightloop-service-map.css",
  "css/brightloop-project-page.css",
  "css/brightloop-service-extended.css?v=8",
  "css/brightloop-service-plan.css",
  "css/brightloop-legal.css",
  "css/brightloop-live-icons.css",
];

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width,initial-scale=1.0" },
      { name: "author", content: "BrightLoop Technology" },
      { title: "BrightLoop Technology" },
      { name: "description", content: siteDescription },
      { name: "theme-color", content: "#071a3b" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "BrightLoop Technology" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=DM+Sans:opsz@9..40&family=Inter:wght@400;500;600;700&family=Spline+Sans:wght@400;500;600;700&display=swap",
      },
      ...siteStyles.map((href) => ({ rel: "stylesheet", href })),
      { rel: "icon", type: "image/png", href: "images/logo/favicon.png?v=4" },
      { rel: "apple-touch-icon", href: "images/logo/apple-touch-icon.png?v=4" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(organizationSchema()),
      },
    ],
  }),
  errorComponent: DefaultCatchBoundary,
  notFoundComponent: () => <StaticPage html={notFoundHtml} />,
  shellComponent: RootDocument,
  component: RootComponent,
});

function RootComponent() {
  return (
    <>
      <Outlet />
      <Toaster />
    </>
  );
}

// The document. There is no index.html: the server renders <html> from here.
function RootDocument({ children }) {
  return (
    <html lang="en" dir="ltr">
      <head>
        <HeadContent />
      </head>
      <body data-react-root="true">
        {children}
        <Scripts />
      </body>
    </html>
  );
}