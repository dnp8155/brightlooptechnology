/**
 * The studio's own writing. Every entry is real, first-hand experience from
 * delivered work, so the blog never shows template filler.
 */
export const ARTICLES = [
  {
    slug: "spreadsheet-to-dashboard",
    title: "When spreadsheets stop working for your business",
    category: "Business systems",
    date: "November 2026",
    excerpt:
      "Most growing businesses do not outgrow Excel in one day. They outgrow it slowly, in a hundred small workarounds that nobody writes down.",
    intro:
      "Spreadsheets are not the problem. The problem starts when the business depends on a file that only one person fully understands, and every question needs a fresh export before it can be answered.",
    sections: [
      {
        heading: "The signs you have already outgrown the spreadsheet",
        paragraphs: [
          "None of these feel urgent on their own. Together they mean the file has quietly become the business process, with no access control, no history and no way to answer a question without asking someone to prepare it first.",
        ],
        items: [
          "Two people keep their own version of the same sheet, and the numbers no longer match",
          "A follow-up is remembered by a person, not by the system",
          "Month-end reports are rebuilt by hand from the same data",
          "Someone has to stay in the file because nobody else knows the formulas",
          "The owner cannot see today's position without waiting for an update",
        ],
      },
      {
        heading: "What a dashboard actually replaces",
        paragraphs: [
          "A useful business dashboard is not a chart gallery. It replaces the routine of asking, waiting and re-checking. The work we build is closer to a small internal product than a report: records live in one place, each change is attributed to a person, and the numbers on screen are the same numbers the team works from.",
          "In practice that means leads, customers, stock, projects or payments in one structured view, filters that answer real questions, and a short path from seeing a problem to acting on it.",
        ],
        items: [
          "One record per customer, lead or order instead of one row per version of the truth",
          "Roles, so staff see what they need and nothing more",
          "Live totals instead of end-of-month reconstruction",
          "Automated reminders where someone was previously chasing manually",
        ],
      },
      {
        heading: "What we build first",
        paragraphs: [
          "We start with the question the business asks every morning, not with the database design. The first release is usually narrow: one workflow, the records it touches and the few numbers that matter. That version goes live early so the team can use it while the rest is still being built.",
          "Migration is part of the job. Existing sheets are cleaned, de-duplicated and imported, because a dashboard that starts empty never gets adopted.",
        ],
      },
      {
        heading: "What it does not need to be",
        paragraphs: [
          "It does not need to be an ERP, and it does not need a twelve-month rollout. Most businesses are better served by a focused internal tool that does one workflow properly, with room to grow, than by a large system that everyone avoids.",
          "If a spreadsheet is still the right answer for part of the business, we say so. The goal is fewer manual steps and clearer numbers, not replacing a tool that already works.",
        ],
      },
    ],
  },
  {
    slug: "legacy-php-to-react",
    title: "Rebuilding a legacy site without losing your rankings",
    category: "Modernisation",
    date: "November 2026",
    excerpt:
      "A rebuild is the moment a site is most likely to lose the search visibility it took years to earn. Most of that risk is avoidable and known in advance.",
    intro:
      "Old PHP sites keep working long past the point where anyone wants to touch them. The rebuild itself is not the risky part; the risky part is doing it without a plan for the URLs, the content and the redirects.",
    sections: [
      {
        heading: "Inventory before design",
        paragraphs: [
          "Before a single page is rebuilt, we pull every URL the site answers on, which ones actually receive traffic, and which ones are linked from inside the site. That list decides what gets rebuilt, what gets merged and what gets retired on purpose rather than by accident.",
        ],
        items: [
          "Every indexed URL, with impressions and clicks where search data exists",
          "Which pages carry the enquiries, not just the traffic",
          "Duplicate and near-duplicate pages competing with each other",
          "Pages that only exist because of an old plugin or a forgotten campaign",
        ],
      },
      {
        heading: "Keep the URLs, or redirect them properly",
        paragraphs: [
          "A rebuild that changes URLs without redirects throws away whatever the old pages had earned. The safest route is keeping the structure the same. Where it has to change, each old URL gets a single permanent redirect to the closest live equivalent, and nothing redirects to a redirect.",
          "Titles, descriptions, headings and the main content of the pages that already rank are carried over first. Redesign can come after the rebuild is stable; rewriting the copy at the same time makes it impossible to tell what caused a change in traffic.",
        ],
      },
      {
        heading: "Ship in stages, not in one weekend",
        paragraphs: [
          "We build the new site in parallel and put it on a staging link the client can open at any time. Pages go live in groups, starting with the ones that matter least, so problems show up before the homepage and the main service pages are touched.",
          "Analytics, Search Console and structured data are set up on the new build before launch, so the first week produces data instead of guesswork.",
        ],
      },
      {
        heading: "What actually breaks in a rebuild",
        paragraphs: [
          "The failures are rarely dramatic. A missing redirect, a form that silently stops sending mail, a stylesheet that blocks rendering, an image pipeline that serves 4 MB photos to phones, or a canonical tag left pointing at the staging domain. Each is small, and each is easy to check before launch.",
          "A short post-launch checklist covering redirects, forms, search indexing and page speed catches nearly all of them, which is why we treat launch as a phase with checks rather than a single upload.",
        ],
      },
    ],
  },
  {
    slug: "website-speed-before-ads",
    title: "Fix the website before you spend on ads",
    category: "Growth",
    date: "November 2026",
    excerpt:
      "Paying for traffic to a slow page is the most expensive way to learn that the page does not convert.",
    intro:
      "Advertising multiplies whatever the site already does. If visitors leave before the page finishes loading, the budget is buying that same result faster and at a higher cost.",
    sections: [
      {
        heading: "Where a slow page loses the money",
        paragraphs: [
          "Most of the loss is invisible in reports: a visitor who leaves after two seconds never appears as a bounce on the campaign you were sure would work. On a phone, on mobile data, a page that takes five seconds to show anything useful has usually already lost the visitor.",
        ],
        items: [
          "Uncompressed images, often several megabytes on a single page",
          "Fonts and scripts loaded from third parties that block the first paint",
          "Layout shifts that move the button just as someone taps it",
          "Forms that do not confirm anything, so people submit twice or give up",
        ],
      },
      {
        heading: "The fixes that matter first",
        paragraphs: [
          "Order matters more than effort. Image weight, render-blocking assets and a clear first screen usually deliver most of the improvement. Chasing a perfect technical score before those basics is a distraction.",
        ],
        items: [
          "Serve correctly sized, modern-format images",
          "Remove or defer scripts that are not needed for the first screen",
          "Make the offer and the action visible without scrolling on a phone",
          "Measure real visitors, not just a lab score",
        ],
      },
      {
        heading: "Then measure before scaling the spend",
        paragraphs: [
          "Once the page loads quickly and the enquiry path is obvious, the campaign numbers start to mean something. We set up conversion tracking on the actions that matter, such as an enquiry form submission or a call click, so budget decisions rest on enquiries rather than clicks.",
          "Only then does raising the ad budget make sense. Spending more on a funnel that leaks simply makes the leak more expensive.",
        ],
      },
    ],
  },
];

export function getArticle(slug) {
  return ARTICLES.find((article) => article.slug === slug) || null;
}