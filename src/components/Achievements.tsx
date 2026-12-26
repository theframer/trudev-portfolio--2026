
const achievements = [
  {
    number: "01",
    type: "CERTIFICATION",
    title: "Zoho CRM Certified Administrator",
    description:
      "Certified knowledge of Zoho CRM administration, configuration, automation, and system management.",
    meta: "Certificate ID: bck3BiC3um",
  },
  {
    number: "02",
    type: "MILESTONE",
    title: "Zoho Premium Partner",
    description:
      "Helped OHO Solutions achieve Zoho Premium Partner status through delivered client projects and technical work in the Zoho ecosystem.",
    meta: "One Hub Operations Pvt. Ltd.",
  },
];

export default function Achievements() {
  return (
    <section
      id="achievements"
      className="content-section achievements-section"
      aria-labelledby="achievements-title"
    >
      <div className="section-container">
        <div className="section-intro">

          <h2 id="achievements-title">CERTIFICATION</h2>
        </div>

        <div className="achievements-list">
          {achievements.map((achievement) => (
            <article
              className="achievement-item"
              key={achievement.number}
            >

              <div className="achievement-content">
                <p className="achievement-type">
                  {achievement.type}
                </p>

                <h3>{achievement.title}</h3>

                <p>{achievement.description}</p>

                {achievement.meta && (
                  <span className="achievement-meta">
                    {achievement.meta}
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
