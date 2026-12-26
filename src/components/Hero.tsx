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
          FORWARD DEPLOYED ENGINEER, KERALA, INDIA (REMOTE)
        </p>

        <p className="hero-name">Amal Dev Anilkumar</p>

        <h1 id="hero-title">
          I SOLVE BUSINESS PROBLEMS AND BUILD NEW PRODUCTS.
        </h1>

        <p className="hero-description">
          SaaS developer and solution architect with 4+&nbsp;years of
          professional experience.
        </p>

        <div className="hero-actions">
          <a className="hero-link" href="#contact">
            Get in touch
          </a>

          <a className="hero-link hero-link-secondary" href="#story">
            See the story
          </a>

          <a
            className="hero-link hero-link-resume"
            href="/Amal_Dev_Anilkumar_Resume.pdf"
            download
          >
            Download resume
          </a>
        </div>
      </div>

      <HeroImage />
    </section>
  );
}
