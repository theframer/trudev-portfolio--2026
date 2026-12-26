export default function SayHello() {
  return (
    <section className="screen" id="contact" aria-labelledby="say-hello">
      <h2 id="say-hello">Say hello.</h2>
      <p className="screen-links">
        <a href="mailto:amaldevanil129@gmail.com?subject=Project%20Enquiry">Email</a>
        <a href="https://www.linkedin.com/in/amal-dev-anilkumar-295071216" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="https://github.com/theframer" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="/Amal_Dev_Anilkumar_Resume.pdf" download>Resume</a>
      </p>
      <p className="screen-role" id="tools">
        Free tools: <a href="/tools/invoice-generator/">Invoice generator</a>,{" "}
        <a href="/tools/pdf-editor/">PDF editor</a>,{" "}
        <a href="/og-generator/">OG tag generator</a>
      </p>
    </section>
  );
}
