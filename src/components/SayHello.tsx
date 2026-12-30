export const github = (
  <a href="https://github.com/theframer" aria-label="GitHub" target="_blank" rel="noopener noreferrer">
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 19c-4.5 1.4-4.5-2.3-6-2.8M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.200 4.2 4.2 0 0 0-.1-3.200s-1.100-.300-3.500 1.3a12 12 0 0 0-6.200 0C6.500 2.800 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.600 2.700 5.700 5.500 6-.6.600-.6 1.200-.5 2V21" />
    </svg>
  </a>
);

export const linkedin = (
  <a href="https://www.linkedin.com/in/amal-dev-anilkumar-295071216" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 11v6M8 7.5v.01M12 17v-6M12 13.5c0-3.5 5-3.5 5 0V17" />
    </svg>
  </a>
);

export default function SayHello() {
  return (
    <section className="screen" id="contact" aria-labelledby="say-hello">
      <h2 id="say-hello">Say hello.</h2>
      <p className="screen-links icons">
        {github}
        <a className="send" href="mailto:amaldevanil129@gmail.com?subject=Project%20Enquiry">Send email</a>
        {linkedin}
      </p>
      <p className="screen-role" id="tools">
        Free tools: <a href="/tools/invoice-generator/">Invoice generator</a>,{" "}
        <a href="/tools/pdf-editor/">PDF editor</a>,{" "}
        <a href="/og-generator/">OG tag generator</a>
      </p>
    </section>
  );
}
