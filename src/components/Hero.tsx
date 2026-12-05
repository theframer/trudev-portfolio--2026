import HeroImage from "@/components/ui/HeroImage";

export default function Hero() {
  return (
    <section
      id="top"
      className="hero"
      aria-labelledby="hero-title"
    >
      <div className="hero-content">
        <p className="hero-eyebrow">
          TECHNICAL TEAM LEAD & SOLUTIONS ARCHITECT · INDIA · OPEN TO REMOTE
        </p>

        <h1 id="hero-title">
          I BUILD TECH
          <br />
          THAT WORKS.
        </h1>

        <p className="hero-description">
          4+ years building multi-tenant SaaS platforms, Zoho systems,
          integrations and AI agent workflows around real business problems.
        </p>

        <div className="hero-actions">
          <a className="hero-link" href="#work">
            Explore my work
            <span aria-hidden="true">↗︎</span>
          </a>

          <a className="hero-link hero-link-secondary" href="#contact">
            Get in touch
            <span aria-hidden="true">↗︎</span>
          </a>

          <a
            className="hero-link hero-link-resume"
            href="/Amal_Dev_Anilkumar_Resume.pdf"
            download
          >
            Download resume
            <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>

      <HeroImage />
    </section>
  );
}
