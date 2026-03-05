function Section({ title, children }) {
  return (
    <div style={{ marginBottom: "1.5rem" }}>
      <h2 style={{
        fontSize: "0.7rem", fontWeight: 700, textTransform: "uppercase",
        letterSpacing: "0.12em", color: "#2d3748", borderBottom: "1.5px solid #e2e8f0",
        paddingBottom: "4px", marginBottom: "0.8rem", fontFamily: "inherit"
      }}>
        {title}
      </h2>
      {children}
    </div>
  );
}

function ResumePreview({ resume }) {
  const { personalInfo, experiences, education, skills } = resume;

  const baseStyle = {
    background: "white", color: "#1a202c",
    fontFamily: "'Segoe UI', Arial, sans-serif",
    padding: "3rem 3.5rem", borderRadius: "8px",
    boxShadow: "0 12px 48px rgba(0,0,0,0.5)",
    border: "1px solid #e2e8f0"
  };

  return (
    <div style={baseStyle}>
      {/* HEADER */}
      <div style={{ borderBottom: "2.5px solid #2d3748", paddingBottom: "1rem", marginBottom: "1.5rem" }}>
        <h1 style={{
          fontSize: "1.9rem", fontWeight: 700, color: "#1a202c",
          letterSpacing: "-0.5px", marginBottom: "0.5rem", lineHeight: 1
        }}>
          {personalInfo.fullName}
        </h1>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.3rem 1.5rem", fontSize: "0.8rem", color: "#4a5568" }}>
          {personalInfo.email && <span>📧 {personalInfo.email}</span>}
          {personalInfo.phone && <span>📱 {personalInfo.phone}</span>}
          {personalInfo.location && <span>📍 {personalInfo.location}</span>}
          {personalInfo.linkedin && <span>🔗 {personalInfo.linkedin.replace(/https?:\/\//, "")}</span>}
          {personalInfo.github && <span>💻 {personalInfo.github.replace(/https?:\/\//, "")}</span>}
        </div>
      </div>

      {/* SUMMARY */}
      {personalInfo.summary && (
        <Section title="Professional Summary">
          <p style={{ color: "#2d3748", lineHeight: 1.6, fontSize: "0.9rem" }}>
            {personalInfo.summary}
          </p>
        </Section>
      )}

      {/* EXPERIENCE */}
      {experiences && experiences.length > 0 && (
        <Section title="Work Experience">
          {experiences.map((exp, i) => (
            <div key={i} style={{ marginBottom: "1.2rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem" }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: "0.95rem", color: "#1a202c" }}>{exp.title}</div>
                  <div style={{ color: "#4a5568", fontSize: "0.85rem", marginTop: "1px" }}>{exp.company}</div>
                </div>
                <div style={{ fontSize: "0.78rem", color: "#718096", whiteSpace: "nowrap", flexShrink: 0 }}>
                  {exp.startDate} – {exp.endDate || "Present"}
                </div>
              </div>
              {exp.bullets && exp.bullets.length > 0 && (
                <ul style={{ paddingLeft: "1.2rem", marginTop: "0.5rem", listStyle: "disc" }}>
                  {exp.bullets.map((bullet, j) => (
                    <li key={j} style={{ marginBottom: "0.35rem", fontSize: "0.85rem", color: "#2d3748", lineHeight: 1.5 }}>
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </Section>
      )}

      {/* EDUCATION */}
      {education && education.length > 0 && (
        <Section title="Education">
          {education.map((edu, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.8rem" }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: "0.95rem", color: "#1a202c" }}>
                  {edu.degree}{edu.field ? ` in ${edu.field}` : ""}
                </div>
                <div style={{ color: "#4a5568", fontSize: "0.85rem" }}>{edu.school}</div>
              </div>
              <div style={{ fontSize: "0.78rem", color: "#718096", textAlign: "right", flexShrink: 0 }}>
                {edu.startDate} – {edu.endDate}
                {edu.gpa && <div>GPA: {edu.gpa}</div>}
              </div>
            </div>
          ))}
        </Section>
      )}

      {/* SKILLS */}
      {skills && skills.length > 0 && (
        <Section title="Technical Skills">
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
            {skills.map((skill, i) => (
              <span key={i} style={{
                background: "#edf2f7", border: "1px solid #e2e8f0",
                borderRadius: "4px", padding: "3px 10px",
                fontSize: "0.78rem", color: "#2d3748", fontWeight: 500
              }}>
                {skill}
              </span>
            ))}
          </div>
        </Section>
      )}
    </div>
  );
}

export default ResumePreview;
