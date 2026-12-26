
const contactLinks = [
  {
    label: "EMAIL",
    title: "Send me an email",
    href: "mailto:amaldevanil129@gmail.com?subject=Project%20Enquiry",
    external: false,
  },
  {
    label: "LINKEDIN",
    title: "Connect on LinkedIn",
    href: "https://www.linkedin.com/in/amal-dev-anilkumar-295071216",
    external: true,
  },
  {
    label: "GITHUB",
    title: "Explore my GitHub projects",
    href: "https://github.com/theframer",
    external: true,
  },
  {
    label: "INSTAGRAM",
    title: "Visit my Instagram",
    href: "https://www.instagram.com/amal_dv_/",
    external: true,
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="content-section contact-section"
      aria-labelledby="contact-title"
    >
      <div className="section-container">
        <div className="section-intro">

          <h2 id="contact-title">GET IN TOUCH</h2>
        </div>

        <div className="contact-content">
          <div className="contact-message">
            <p>
              Open to full-time, part-time, contract and freelance work,
              primarily remote. Hiring or have a problem to solve? Let&apos;s talk.
            </p>

            <p>
              You can hire me as a forward deployed engineer, solution
              architect, full stack developer, SaaS developer, Zoho developer,
              Zoho CRM consultant or AI integration developer.
            </p>
          </div>

          <div className="contact-details">
            {contactLinks.map((link) => (
              <a
                key={link.label}
                className="contact-link"
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={
                  link.external
                    ? "noopener noreferrer"
                    : undefined
                }
                aria-label={`${link.title}${
                  link.external ? " (opens in a new tab)" : ""
                }`}
              >
                <span>{link.label}</span>
                <strong>{link.title}</strong>
              </a>
            ))}
          </div>
        </div>
        <div className="contact-facts">
          <p>
            Technical Team Lead &amp; Solutions Architect at Agent Time. Senior
            Lead Developer and Zoho Developer at OHO Solutions before that.
            Zoho CRM Administrator, certified 2023.
          </p>
          <p id="tools">
            Free tools: <a href="/tools/invoice-generator/">Invoice generator</a>,{" "}
            <a href="/tools/pdf-editor/">PDF editor</a>,{" "}
            <a href="/og-generator/">OG tag generator</a>
          </p>
        </div>
      </div>
    </section>
  );
}
