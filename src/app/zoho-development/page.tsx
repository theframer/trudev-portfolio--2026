import ServicePage, { serviceMetadata } from "@/components/ServicePage";
import ZohoCloud from "@/components/ZohoCloud";

const service = {
  path: "/zoho-development/",
  title: "Freelance Zoho One Developer in India: Entire Zoho Ecosystem",
  description: "Hire a Zoho One developer in India for CRM, Creator, Desk, Books, Analytics and more: setup, Deluge automation and integrations. Remote.",
  kicker: "Zoho developer · Zoho One",
  heading: <><span className="line">Your problem first.</span> <span className="line">Then the <em>right</em> Zoho.</span></>,
  intro: "Zoho developer in Kerala, India. I make your sales, finance, support and marketing apps run as one system.",
  project: "A buyers agency suite on Zoho",
  blocks: [
    ["Set up", "Zoho One across CRM, Books, Desk, Analytics, Projects and Marketing Automation."],
    ["Build", "Creator apps, Catalyst functions, CRM widgets, Vertical Studio products and Zia agents."],
    ["Connect", "Xero, MYOB, Sage X3, Zoho Books, and Twilio SMS and WhatsApp."],
    ["Support", "Onboarding, guides and training, so your team can use it from day one."],
  ] as [string, string][],
};

export const metadata = serviceMetadata(service);

export default function ZohoDevelopmentPage() {
  return (
    <ServicePage
      {...service}
      rain={<ZohoCloud />}
      credential="Zoho CRM Administrator certification earned in 2023, credential ID bck3BiC3um. If you are looking for a Zoho expert or Zoho specialist, I can set up, build and connect your Zoho One. New to Zoho? It is a cloud software platform, much like Salesforce."
    />
  );
}
