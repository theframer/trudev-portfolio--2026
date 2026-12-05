"use client";

const projects = [
  {
    number: "01",
    title: "Agent Time Platform",
    category: "SAAS · PRODUCT DEVELOPMENT",
    problem:
      "Real estate buyers agencies needed a purpose-built platform to manage clients, properties, compliance and communications in one place.",
    whatIDid:
      "Architected and built a multi-tenant vertical SaaS monorepo with database-per-tenant isolation, RBAC, AES-256-GCM encryption, Xero and Twilio integrations, and GitHub Actions CI. Directed a 5-person team as technical lead and sole codebase owner.",
    stack: "Next.js 15, TypeScript, Prisma, Neon Postgres, Better Auth, Xero OAuth, Twilio",
  },
  {
    number: "02",
    title: "Buyers Agency Suite",
    category: "ZOHO · CRM · VERTICAL STUDIO",
    problem:
      "Buyers agencies needed a structured CRM and workflow tool before the custom SaaS platform was built.",
    whatIDid:
      "Built and sold a vertical CRM for real estate buyers agencies on Zoho Vertical Studio. Added property data widgets in Zoho CRM as a paid add-on on Zoho Catalyst with credit ledgers.",
    stack: "Zoho Vertical Studio, Zoho CRM, Zoho Catalyst, Deluge",
  },
  {
    number: "03",
    title: "This Portfolio",
    category: "WEBPAGE · TRUDEV.IN",
    problem:
      "Needed a portfolio that shows real work, runs fast, and is easy to maintain without a backend.",
    whatIDid:
      "Designed, built and deployed a statically exported Next.js site on GitHub Pages with a custom domain, developer tools, and an Open Graph image generator.",
    stack: "Next.js, TypeScript, Static Export, GitHub Pages",
  },
];

export default function Work() {
  return (
    <section
      id="work"
      className="content-section work-section"
      aria-labelledby="work-title"
    >
      <div className="section-container">
        <div className="section-intro">
          <p className="section-eyebrow">02 · SELECTED WORK</p>

          <h2 id="work-title">
            WORK
            <br />
            WITH PROOF.
          </h2>
        </div>

        <div className="work-list">
          {projects.map((project) => (
            <article className="work-item" key={project.number}>
              <div className="work-index">{project.number}</div>

              <div className="work-details">
                <h3>{project.title}</h3>
                <p className="work-category">{project.category}</p>

                <dl className="work-breakdown">
                  <div className="work-breakdown-row">
                    <dt>Problem</dt>
                    <dd>{project.problem}</dd>
                  </div>
                  <div className="work-breakdown-row">
                    <dt>What I did</dt>
                    <dd>{project.whatIDid}</dd>
                  </div>
                  <div className="work-breakdown-row">
                    <dt>Stack</dt>
                    <dd>{project.stack}</dd>
                  </div>
                </dl>
              </div>

              <span className="work-arrow" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
