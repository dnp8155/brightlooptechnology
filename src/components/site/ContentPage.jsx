import { Link } from "@tanstack/react-router";
import SiteShell from "@/components/site/SiteShell";

/**
 * Long-form article page in the site's own shell. One h1, structured sections,
 * optional bullet lists, project links and a Q&A block so the content is easy
 * for search engines and AI assistants to quote.
 */
export default function ContentPage({ title, intro, sections }) {
  return (
    <SiteShell>
      <section className="brightloop-legal">
        <div className="container">
          <h1>{title}</h1>
          {intro ? <p className="legal-intro">{intro}</p> : null}
          <article>
            {sections.map((section) => (
              <div key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph.slice(0, 48)}>{paragraph}</p>
                ))}
                {section.items ? (
                  <ul>
                    {section.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
                {section.links ? (
                  <ul className="legal-links">
                    {section.links.map((link) => (
                      <li key={link.label}>
                        <Link to={link.to}>{link.label}</Link>
                        <span>{link.note}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
                {section.faqs?.map((faq) => (
                  <div key={faq.question}>
                    <h3>{faq.question}</h3>
                    <p>{faq.answer}</p>
                  </div>
                ))}
              </div>
            ))}
          </article>
        </div>
      </section>
    </SiteShell>
  );
}