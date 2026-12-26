import ServicePage, { serviceMetadata } from "@/components/ServicePage";

const service = {
  path: "/ai-automation/",
  title: "AI Agent and Automation Developer in India",
  description: "AI agents, chatbots, voice agents and workflow automation with n8n, Vapi, Zoho Zia and MCP, connected to your CRM. Remote developer in India.",
  heading: <>AI agents and automation for the daily <em>work</em></>,
  intro: "I add AI where it removes real work, and keep fixed rules where they are safer.",
  project: "An AI agent workspace",
  blocks: [
    ["Answer", "Chatbots and agents with Zoho Zia Agents, on your website or inside Zoho."],
    ["Follow up", "Voice agents with Vapi and n8n for leads, follow-ups and collecting information."],
    ["Automate", "Workflows across your tools with n8n, webhooks and APIs."],
    ["Connect", "AI assistants that work with your business data through MCP."],
  ] as [string, string][],
};

export const metadata = serviceMetadata(service);

export default function AiAutomationPage() {
  return <ServicePage {...service} />;
}
