import { createFileRoute } from "@tanstack/react-router";
import LegalPage from "@/components/site/LegalPage";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/terms")({
  head: () =>
    pageHead({
      path: "/terms",
      title: "Terms & Conditions | BrightLoop Technology",
      description:
        "The terms that apply when you use the BrightLoop Technology website or work with us on a website, app, automation or marketing project.",
    }),
  component: TermsPage,
});

const SECTIONS = [
  {
    heading: "1. About these terms",
    paragraphs: [
      "These terms govern your use of this website and any proposal, quotation or project agreement with BrightLoop Technology. By using the site or engaging us, you accept them.",
      "If a signed proposal or statement of work says something different, that document takes priority for that project.",
    ],
  },
  {
    heading: "2. Our services",
    paragraphs: [
      "We provide web and mobile development, UI and UX design, custom software, cloud and DevOps work, AI and automation, digital marketing, content and support services.",
      "Scope, deliverables, timeline and price for a project are confirmed in writing before work starts. Anything not listed in that scope is a new piece of work.",
    ],
  },
  {
    heading: "3. Quotes and proposals",
    paragraphs: [
      "Quotations stay valid for 30 days unless stated otherwise. Estimates are based on the information available at the time; if requirements change significantly, we will discuss a revised scope and cost with you before continuing.",
    ],
  },
  {
    heading: "4. Your responsibilities",
    paragraphs: [
      "You agree to give us the content, access, feedback and approvals we need to deliver the work, and to respond to review requests within a reasonable time.",
      "You confirm that any content, logo, image or data you supply is yours to use or properly licensed, and that it does not infringe anyone else's rights.",
    ],
  },
  {
    heading: "5. Payments",
    paragraphs: [
      "Projects are usually billed in milestones, with an advance before work begins. Invoices are due within the period stated on the invoice.",
      "Ongoing support, hosting management and marketing retainers are billed in advance for the agreed period. We may pause delivery on overdue accounts after notifying you.",
    ],
  },
  {
    heading: "6. Revisions and approvals",
    paragraphs: [
      "Each project phase includes the revision rounds stated in the proposal. Additional changes are quoted separately. Once a phase is approved, later changes are handled as new work.",
    ],
  },
  {
    heading: "7. Ownership and licences",
    paragraphs: [
      "On full payment, you own the final deliverables we created for you, including custom design and code written specifically for your project.",
      "We keep ownership of our pre-existing tools, frameworks, libraries and internal components, and grant you a perpetual licence to use them as part of your delivered project. Third-party software, fonts and plugins remain governed by their own licences.",
    ],
  },
  {
    heading: "8. Support and maintenance",
    paragraphs: [
      "Delivery includes the launch support described in your proposal. After that, fixes, updates and monitoring are covered by a separate maintenance plan or quoted per request.",
      "We are not responsible for issues caused by changes made by you or a third party after handover.",
    ],
  },
  {
    heading: "9. Confidentiality",
    paragraphs: [
      "Both sides agree to keep the other's non-public business information confidential and to use it only for the purpose of the project.",
      "Unless you ask us not to, we may show the finished work in our portfolio and case studies.",
    ],
  },
  {
    heading: "10. Limitation of liability",
    paragraphs: [
      "We deliver work with professional care, but we do not guarantee specific business outcomes such as search rankings, traffic, conversion rates or revenue.",
      "To the extent permitted by law, our total liability for any claim relating to a project is limited to the fees paid for that project.",
    ],
  },
  {
    heading: "11. Ending an engagement",
    paragraphs: [
      "Either side may end an engagement with 14 days written notice. You remain responsible for work completed and costs committed up to that point, and we will hand over completed work.",
    ],
  },
  {
    heading: "12. Changes and contact",
    paragraphs: [
      "We may update these terms from time to time. The version published here applies from the date shown above.",
      "For any question about these terms, email brightlooptechnology@gmail.com or call 8155069901.",
    ],
  },
];

function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      intro="Simple, plain-language terms for using this website and working with BrightLoop Technology."
      updated="18 November 2026"
      sections={SECTIONS}
    />
  );
}