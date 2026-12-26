type Tool = {
  name: string;
  description: string;
  url: string;
  type?: string;
};

const tools: Tool[] = [
  {
    name: "INVOICE GENERATOR",
    description:
      "Create a clean invoice, update totals as you work, and download a PDF. Free to use, with your details kept on your device.",
    url: "/tools/invoice-generator/",
    type: "Free",
  },
  {
    name: "PDF EDITOR",
    description:
      "Edit supported PDF text, move or erase detected objects, and add text. Files stay on your device.",
    url: "/tools/pdf-editor/",
    type: "Free prototype",
  },
  {
    name: "OG TAG GENERATOR",
    description:
      "Preview and copy Open Graph and Twitter card metadata for any page, ready to paste.",
    url: "/og-generator/",
    type: "Free",
  },
];

export default function Tools() {
  return (
    <section id="tools" className="content-section tools-section">
      <div className="section-container">
        <div className="section-intro">
          <h2>FREE TOOLS</h2>
        </div>

        <p className="tools-description">
          Browser tools I built for invoices, PDF edits and link previews.
        </p>

        {tools.length > 0 ? (
          <div className="tools-grid">
            {tools.map((tool) => (
              <article className="tool-card" key={tool.name}>
                <div className="tool-card-top">
                  {tool.type && <span className="tool-status">{tool.type}</span>}
                </div>
                <h3>{tool.name}</h3>
                <p>{tool.description}</p>
                <a href={tool.url}>
                  Open free {tool.name.toLowerCase()}
                </a>
              </article>
            ))}
          </div>
        ) : (
          <div className="tools-empty-state">
            <span className="tools-empty-index" aria-hidden="true">01</span>
            <p>Your tools will appear here as you add them.</p>
          </div>
        )}
      </div>
    </section>
  );
}
