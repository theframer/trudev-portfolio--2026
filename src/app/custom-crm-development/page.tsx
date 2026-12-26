import ServicePage, { serviceMetadata } from "@/components/ServicePage";

const service = {
  path: "/custom-crm-development/",
  title: "Custom CRM and SaaS Development in India",
  description: "Custom CRM and SaaS development with Next.js, TypeScript and PostgreSQL, from requirements to release and onboarding. Remote developer in India.",
  heading: <>Custom CRM and SaaS development, built around <em>you</em></>,
  intro: "When a ready-made CRM stops fitting, I turn the way your team works into software.",
  project: "A multi-tenant CRM",
  blocks: [
    ["Discover", "Work out what to build with founders and the people who will use it."],
    ["Design", "Database and architecture, with a separate database for each customer if you need it."],
    ["Build", "Next.js, TypeScript, Prisma and PostgreSQL, with role-based access and audit logging."],
    ["Release", "Connect email, SMS and accounting, then onboard your team."],
  ] as [string, string][],
};

export const metadata = serviceMetadata(service);

export default function CustomCrmDevelopmentPage() {
  return <ServicePage {...service} />;
}
