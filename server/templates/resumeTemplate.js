function generateResumeHTML(resume) {
  const { personalInfo, experiences, education, skills } = resume;

  function formatDate(dateStr) {
    if (!dateStr || dateStr === "Present") return dateStr || "";
    const match = dateStr.match(/^(\d{4})-(\d{2})$/);
    if (match) {
      const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
      return `${months[parseInt(match[2]) - 1]} ${match[1]}`;
    }
    return dateStr;
  }

  const experiencesHTML = experiences.map(exp => `
    <div class="entry">
      <div class="entry-header">
        <div>
          <div class="entry-title">${exp.title}</div>
          <div class="entry-subtitle">${exp.company}</div>
        </div>
        <div class="entry-date">${formatDate(exp.startDate)} – ${formatDate(exp.endDate) || "Present"}</div>
      </div>
      <ul class="bullets">
        ${(exp.bullets || []).map(b => `<li>${b}</li>`).join("")}
      </ul>
    </div>
  `).join("");

  const educationHTML = education.map(edu => `
    <div class="entry">
      <div class="entry-header">
        <div>
          <div class="entry-title">${edu.degree}${edu.field ? ` in ${edu.field}` : ""}</div>
          <div class="entry-subtitle">${edu.school}</div>
        </div>
        <div class="entry-date">
          ${formatDate(edu.startDate)} – ${formatDate(edu.endDate)}
          ${edu.gpa ? `<div style="font-size:0.75rem;margin-top:2px;">GPA: ${edu.gpa}</div>` : ""}
        </div>
      </div>
    </div>
  `).join("");

  const skillsHTML = skills.map(s => `<span class="skill-chip">${s}</span>`).join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${personalInfo.fullName} - Resume</title>
  <style>
    * { margin:0; padding:0; box-sizing:border-box; }
    body {
      font-family: 'Segoe UI', Arial, sans-serif;
      color: #1a202c;
      font-size: 9.5pt;
      line-height: 1.45;
      background: white;
    }
    .page { max-width:800px; margin:0 auto; padding:2.5rem 3rem; }
    .header { border-bottom:2.5px solid #2d3748; padding-bottom:1rem; margin-bottom:1.2rem; }
    .name { font-size:26pt; font-weight:700; color:#1a202c; letter-spacing:-0.5px; line-height:1; margin-bottom:0.5rem; }
    .contact-line { display:flex; flex-wrap:wrap; gap:0.3rem 1.2rem; font-size:8.5pt; color:#4a5568; }
    .contact-line a { color:#2b6cb0; text-decoration:none; }
    .section { margin-bottom:1.2rem; }
    .section-title { font-size:10pt; font-weight:700; text-transform:uppercase; letter-spacing:0.1em; color:#2d3748; border-bottom:1px solid #cbd5e0; padding-bottom:3px; margin-bottom:0.7rem; }
    .summary { font-size:9.5pt; color:#2d3748; line-height:1.5; }
    .entry { margin-bottom:0.9rem; }
    .entry-header { display:flex; justify-content:space-between; align-items:flex-start; gap:1rem; }
    .entry-title { font-weight:700; font-size:10pt; color:#1a202c; }
    .entry-subtitle { font-size:9pt; color:#4a5568; margin-top:1px; }
    .entry-date { font-size:8.5pt; color:#718096; white-space:nowrap; text-align:right; flex-shrink:0; }
    .bullets { margin-top:0.4rem; padding-left:1.2rem; list-style:disc; }
    .bullets li { margin-bottom:0.3rem; font-size:9pt; color:#2d3748; line-height:1.4; }
    .skills-container { display:flex; flex-wrap:wrap; gap:0.4rem; }
    .skill-chip { background:#edf2f7; border:1px solid #e2e8f0; border-radius:4px; padding:2px 8px; font-size:8.5pt; color:#2d3748; font-weight:500; }
  </style>
</head>
<body>
  <div class="page">
    <div class="header">
      <div class="name">${personalInfo.fullName}</div>
      <div class="contact-line">
        ${personalInfo.email ? `<span>📧 <a href="mailto:${personalInfo.email}">${personalInfo.email}</a></span>` : ""}
        ${personalInfo.phone ? `<span>📱 ${personalInfo.phone}</span>` : ""}
        ${personalInfo.location ? `<span>📍 ${personalInfo.location}</span>` : ""}
        ${personalInfo.linkedin ? `<span>🔗 <a href="${personalInfo.linkedin}">${personalInfo.linkedin.replace(/https?:\/\//,"")}</a></span>` : ""}
        ${personalInfo.github ? `<span>💻 <a href="${personalInfo.github}">${personalInfo.github.replace(/https?:\/\//,"")}</a></span>` : ""}
      </div>
    </div>

    ${personalInfo.summary ? `
    <div class="section">
      <div class="section-title">Professional Summary</div>
      <p class="summary">${personalInfo.summary}</p>
    </div>` : ""}

    ${experiences.length > 0 ? `
    <div class="section">
      <div class="section-title">Work Experience</div>
      ${experiencesHTML}
    </div>` : ""}

    ${education.length > 0 ? `
    <div class="section">
      <div class="section-title">Education</div>
      ${educationHTML}
    </div>` : ""}

    ${skills.length > 0 ? `
    <div class="section">
      <div class="section-title">Technical Skills</div>
      <div class="skills-container">${skillsHTML}</div>
    </div>` : ""}
  </div>
</body>
</html>`;
}

module.exports = { generateResumeHTML };
