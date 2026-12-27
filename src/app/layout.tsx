import type { Metadata, Viewport } from "next";
import CustomCursor from "@/components/CustomCursor";
import "./globals.css";
import { Anton } from "next/font/google";
import ServiceWorkerRegistration from "@/components/ServiceWorkerRegistration";
import { AUTHOR_NAME, SITE_NAME, SITE_URL } from "@/lib/site";

// The tall heading font, shared by every page.
const display = Anton({ weight: "400", subsets: ["latin"], variable: "--display" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: "Amal Dev Anilkumar | Forward Deployed Engineer & Zoho Developer",
    template: "%s | TRUDEV",
  },

  description:
    "Forward deployed engineer, Zoho developer and SaaS full stack developer from India. Open to remote full-time, part-time, contract and freelance work.",

  applicationName: "TRUDEV",

  keywords: [
    "Forward Deployed Engineer",
    "Solution Architect",
    "Full Stack Developer",
    "Software Developer",
    "SaaS Developer",
    "Zoho Developer",
    "Freelance Zoho Developer",
    "Zoho CRM Consultant",
    "AI Integration Developer",
    "Next.js Developer",
    "Remote Developer India",
    "Contract Developer",
  ],

  authors: [
    {
      name: AUTHOR_NAME,
      url: SITE_URL,
    },
  ],

  creator: AUTHOR_NAME,

  publisher: AUTHOR_NAME,

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  manifest: "/manifest.webmanifest",

  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Amal Dev Anilkumar | Forward Deployed Engineer & Zoho Developer",
    description:
      "Forward deployed engineer, Zoho developer and SaaS full stack developer from India. Open to remote full-time, part-time, contract and freelance work.",
    siteName: "TRUDEV",
    locale: "en_IN",
  },

  twitter: {
    card: "summary_large_image",
    title: "Amal Dev Anilkumar | Forward Deployed Engineer & Zoho Developer",
    description:
      "Forward deployed engineer, Zoho developer and SaaS full stack developer from India. Open to remote full-time, part-time, contract and freelance work.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "dark",
  themeColor: "#080808",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={display.variable} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        {/* Applies a saved light-mode choice before anything is painted. */}
        <script dangerouslySetInnerHTML={{ __html: `try{document.documentElement.dataset.theme=localStorage.getItem("trudev-theme")||"dark"}catch(e){}` }} />
        <ServiceWorkerRegistration />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                "@context": "https://schema.org",
                "@type": "Person",
                "@id": `${SITE_URL}/#person`,
                name: AUTHOR_NAME,
                url: `${SITE_URL}/`,
                jobTitle: "Technical Team Lead & Solutions Architect",
                description:
                  "Forward deployed engineer, Zoho developer and SaaS full stack developer from India. Open to remote full-time, part-time, contract and freelance work.",
                address: {
                  "@type": "PostalAddress",
                  addressLocality: "Alappuzha",
                  addressRegion: "Kerala (Keralam)",
                  addressCountry: "IN",
                },
                sameAs: [
                  "https://www.linkedin.com/in/amal-dev-anilkumar-295071216",
                  "https://github.com/theframer", "https://www.upwork.com/freelancers/~01311716cf9924bdf6", "https://www.freelancer.com/u/amaldevanilkumar",
                ],
                knowsAbout: [
                  "Zoho Development",
                  "Zoho Deluge",
                  "Zoho Creator",
                  "Zoho Catalyst",
                  "Zoho Vertical Studio",
                  "Multi-Tenant SaaS",
                  "AI Automation",
                  "Freelance Software Development",
                  "Forward Deployed Engineering",
                  "Solution Architecture",
                  "Full Stack Development",
                  "SaaS",
                  "AI Agents",
                  "Model Context Protocol",
                  "Web Application Development",
                  "API Integration",
                  "CRM Development",
                  "Workflow Automation",
                  "Zoho CRM",
                  "JavaScript",
                  "TypeScript",
                  "React",
                  "Next.js",
                  "Node.js",
                ],
              },
              {
                "@context": "https://schema.org",
                "@type": "WebSite",
                "@id": `${SITE_URL}/#website`,
                name: SITE_NAME,
                url: `${SITE_URL}/`,
                description:
                  "TRUDEV is the portfolio of Amal Dev Anilkumar, a Forward Deployed Engineer, Zoho developer and Solutions Architect with 4+ years of experience.",
                inLanguage: "en-IN",
                publisher: {
                  "@type": "Person",
                  "@id": `${SITE_URL}/#person`,
                },
              },
            ]).replace(/</g, "\\u003c"),
          }}
        />
        {children}
        <CustomCursor />
      </body>
    </html>
  );
}
