export const SITE_URL = "https://brightlooptechnology.in";
export const SITE_NAME = "BrightLoop Technology";
export const SITE_EMAIL = "brightlooptechnology@gmail.com";
export const SITE_PHONE = "+918155069901";

const LOGO_URL = `${SITE_URL}/images/logo/brightloop-logo.png`;
const OG_IMAGE = LOGO_URL;

const SITE_DESCRIPTION =
  "BrightLoop Technology is a website development and IT company in Gujarat, India building websites, mobile apps, custom software, cloud systems, AI automation and SEO growth campaigns for businesses across Ahmedabad, Surat, Vadodara, Rajkot and worldwide.";

const DEFAULT_KEYWORDS =
  "website development in Gujarat, web design company in Gujarat, IT company in Gujarat, software development Gujarat, website developer Ahmedabad, web development Surat, IT services Vadodara, software company Rajkot, mobile app development Gujarat, SEO company Gujarat, BrightLoop Technology";

export const absoluteUrl = (path) => `${SITE_URL}${path === "/" ? "/" : path}`;

/** Site-wide identity: who we are, how to reach us, what we do. */
export const organizationSchema = () => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      alternateName: "BrightLoop",
      url: `${SITE_URL}/`,
      logo: { "@type": "ImageObject", url: LOGO_URL },
      image: OG_IMAGE,
      description: SITE_DESCRIPTION,
      email: SITE_EMAIL,
      telephone: SITE_PHONE,
      priceRange: "$$",
      address: { "@type": "PostalAddress", addressRegion: "Gujarat", addressCountry: "IN" },
      areaServed: [
        { "@type": "State", name: "Gujarat" },
        { "@type": "City", name: "Ahmedabad" },
        { "@type": "City", name: "Surat" },
        { "@type": "City", name: "Vadodara" },
        { "@type": "City", name: "Rajkot" },
        { "@type": "City", name: "Gandhinagar" },
        { "@type": "Country", name: "India" },
        { "@type": "Place", name: "Worldwide" },
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "sales",
          name: "Dipak Patel",
          email: SITE_EMAIL,
          telephone: SITE_PHONE,
          areaServed: "Worldwide",
          availableLanguage: ["en", "hi"],
        },
      ],
      knowsAbout: [
        "Website development",
        "Mobile app development",
        "UI and UX design",
        "Custom software and SaaS",
        "Cloud and DevOps",
        "AI and automation",
        "SEO",
        "Performance marketing",
        "IT support and maintenance",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      inLanguage: "en-IN",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
});

/**
 * Per-page title, description, canonical, social tags and structured data.
 * `path` is the app route; `schema` adds page-specific nodes to the graph.
 */
export function pageHead({
  title,
  description,
  path,
  keywords = DEFAULT_KEYWORDS,
  type = "website",
  robots = "index, follow, max-image-preview:large, max-snippet:-1",
  schema = [],
}) {
  const url = absoluteUrl(path);
  const graph = [
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: title,
      description,
      inLanguage: "en-IN",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
    },
    ...(path === "/"
      ? []
      : [
          {
            "@type": "BreadcrumbList",
            "@id": `${url}#breadcrumb`,
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
              { "@type": "ListItem", position: 2, name: title.split("|")[0].trim(), item: url },
            ],
          },
        ]),
    ...schema,
  ];

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "keywords", content: keywords },
      { name: "geo.region", content: "IN-GJ" },
      { name: "geo.placename", content: "Gujarat, India" },
      { name: "robots", content: robots },
      { property: "og:type", content: type },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:alt", content: `${SITE_NAME} digital product studio` },
      { property: "og:locale", content: "en_IN" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }),
      },
    ],
  };
}