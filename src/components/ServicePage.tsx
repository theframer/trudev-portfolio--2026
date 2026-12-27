import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, absoluteUrl } from "@/lib/site";
import Footer from "@/components/Footer";
import RevealOnScroll from "@/components/RevealOnScroll";
import SayHello from "@/components/SayHello";
import ScrollArrow from "@/components/ScrollArrow";
import ScrollScenes from "@/components/ScrollScenes";
import ThemeToggle from "@/components/ThemeToggle";
import TopBar from "@/components/TopBar";
import { Shots, projects } from "@/components/Work";
import { services } from "@/data/services";

type Service = {
  path: string;
  title: string;
  description: string;
  /** Small line above the headline: the phrase people search for. */
  kicker?: string;
  heading: React.ReactNode;
  intro: string;
  /** Title of the project on the home page whose screenshots prove this service. */
  project: string;
  blocks: [name: string, text: string][];
};

export function serviceMetadata({ path, title, description }: Service): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", url: absoluteUrl(path), title, description, siteName: SITE_NAME, locale: "en_IN" },
  };
}

// The same frame as the home page: top bar, big centred headlines, screenshots, "Say hello".
export default function ServicePage({ path, kicker, heading, intro, project, blocks, rain, credential }: Service & { rain?: React.ReactNode; credential?: string }) {
  const proof = projects.find((item) => item.title === project)!;

  return (
    <>
      <RevealOnScroll />
      <ScrollScenes />
      <TopBar />

      <main id="top">
        <section className="screen service-hero">
          {kicker && <p className="when">{kicker}</p>}
          <h1>{heading}</h1>
          <p className="note">{intro}</p>
          {rain}
        </section>

        <section className="project" id="projects">
          <div className="project-head reveal" data-reveal>
            <p className="when">Proof</p>
            <h2>{proof.title}</h2>
            <p className="note">
              {proof.text}
              {" "}
              <a className="know-more" href="#contact">Know more</a>
            </p>
          </div>
          <Shots project={proof} />
        </section>

        <section className="screen" aria-labelledby="what-title">
          <h2 id="what-title" className="reveal" data-reveal>
            What I <em>do</em>.
          </h2>
          <ul className="blocks">
            {blocks.map(([name, text]) => (
              <li key={name} className="reveal" data-reveal>
                <h3>{name}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
          {credential && <p className="screen-role">{credential}</p>}
          <p className="screen-role">
            Also:{" "}
            {services.filter((service) => service.path !== path).map((service, index) => (
              <span key={service.path}>
                {index > 0 && ", "}
                <Link href={service.path}>{service.label}</Link>
              </span>
            ))}
          </p>
        </section>

        <SayHello />
      </main>

      <Footer />
      <ThemeToggle />
      <ScrollArrow />
    </>
  );
}
