/**
 * One source of truth for the details and small fixes that must appear on every
 * ported page. The original markup is never edited, so a value changes here and
 * the whole site follows.
 */
export const SITE_CONTACT = {
  name: "Dipak Patel",
  email: "brightlooptechnology@gmail.com",
  phone: "8155069901",
  phoneHref: "tel:+918155069901",
  whatsapp: "https://wa.me/918155069901",
};

const REPLACEMENTS = [
  // Contact details left over from the original template.
  ["tel:+123-456-7890", SITE_CONTACT.phoneHref],
  ["+123-456-7890", SITE_CONTACT.phone],
  ["+91 98765 43210", `+91 ${SITE_CONTACT.phone}`],
  ["info@example.com", SITE_CONTACT.email],
  ["hello@brightlooptechnology.com", SITE_CONTACT.email],
  ["hello@brightloop.tech", SITE_CONTACT.email],
  ["6391 Elgin St. Celina, 10299", `${SITE_CONTACT.name}, India`],
  ["https://wa.me/", SITE_CONTACT.whatsapp],

  // Dead links that now lead somewhere real.
  ['href="#" class="te-quote-btn"', 'href="/contact" class="te-quote-btn"'],
  ['href="#">Terms & Condition</a>', 'href="/terms">Terms &amp; Conditions</a>'],
  ['href="#">Privacy Policy</a>', 'href="/privacy">Privacy Policy</a>'],

  // Blog was reachable but missing from the menu.
  [
    '<li><a href="/contact">Contact</a></li>',
    '<li><a href="/blog">Blog</a></li><li><a href="/contact">Contact</a></li>',
  ],

  ["Get Free Link", "Quick Links"],

  // The industrial and B2B landing page stays one click from every page.
  [
    '<li><a href="/project">Our Portfolio</a></li>',
    '<li><a href="/project">Our Portfolio</a></li><li><a href="/manufacturing-websites">Manufacturing Websites</a></li>',
  ],

  // The contact page shows who the visitor will actually talk to.
  [
    `<div class="contact-method-card">
                    <i class="fa-solid fa-location-dot"></i>
                    <div>
                        <strong>Location</strong>
                        <span>India based, working remotely</span>
                        <small>Remote friendly</small>
                    </div>
                </div>`,
    `<div class="contact-method-card">
                    <i class="fa-solid fa-user-tie"></i>
                    <div>
                        <strong>Talk to</strong>
                        <span>${SITE_CONTACT.name}</span>
                        <small>Direct response</small>
                    </div>
                </div>`,
  ],
  // Dead social icons led nowhere, so the real reachable channels replaced them.
  ["<span>Follow us:</span>", "<span>Reach us:</span>"],
  [
    '<a href="#"><i class="fa-brands fa-facebook-f"></i></a>',
    `<a href="${SITE_CONTACT.whatsapp}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp"><i class="fa-brands fa-whatsapp"></i></a>`,
  ],
  [
    '<a href="#"><i class="fa-brands fa-twitter"></i></a>',
    `<a href="mailto:${SITE_CONTACT.email}" aria-label="Email BrightLoop Technology"><i class="fa-solid fa-envelope"></i></a>`,
  ],
  [
    '<a href="#"><i class="fa-brands fa-linkedin-in"></i></a>',
    `<a href="${SITE_CONTACT.phoneHref}" aria-label="Call BrightLoop Technology"><i class="fa-solid fa-phone"></i></a>`,
  ],
  ['<a href="#"><i class="fa-brands fa-youtube"></i></a>', ""],

  // The footer listed two template posts that were never written.
  [
    '<a href="/blog-details">How To Impact Robot AI In The Future</a>',
    '<a href="/blog/spreadsheet-to-dashboard">When spreadsheets stop working for your business</a>',
  ],
  [
    '<a href="/blog-details">Elevate Your Business With IT Expertise</a>',
    '<a href="/blog/legacy-php-to-react">Rebuilding a legacy site without losing your rankings</a>',
  ],
  ['<span class="te-latest-post-meta">January 11, 2023</span>', '<span class="te-latest-post-meta">November 2026</span>'],
];

export function renderSiteHtml(html) {
  return REPLACEMENTS.reduce((out, [from, to]) => out.split(from).join(to), html);
}