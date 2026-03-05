import { useState } from "react";

function ResumeForm({ onSubmit, isLoading }) {
  const [personalInfo, setPersonalInfo] = useState({
    fullName: "", email: "", phone: "", location: "",
    linkedin: "", github: "", portfolio: "", summary: ""
  });

  const [experiences, setExperiences] = useState([{
    id: 1, company: "", title: "", startDate: "",
    endDate: "", current: false, description: ""
  }]);

  const [education, setEducation] = useState([{
    id: 1, school: "", degree: "", field: "",
    startDate: "", endDate: "", gpa: ""
  }]);

  const [skills, setSkills] = useState([]);
  const [skillInput, setSkillInput] = useState("");

  const handlePersonalChange = (e) => {
    const { name, value } = e.target;
    setPersonalInfo(prev => ({ ...prev, [name]: value }));
  };

  const addExperience = () => {
    setExperiences(prev => [...prev, {
      id: Date.now(), company: "", title: "", startDate: "",
      endDate: "", current: false, description: ""
    }]);
  };

  const removeExperience = (id) => {
    setExperiences(prev => prev.filter(exp => exp.id !== id));
  };

  const handleExperienceChange = (id, field, value) => {
    setExperiences(prev =>
      prev.map(exp => exp.id === id ? { ...exp, [field]: value } : exp)
    );
  };

  const addEducation = () => {
    setEducation(prev => [...prev, {
      id: Date.now(), school: "", degree: "", field: "",
      startDate: "", endDate: "", gpa: ""
    }]);
  };

  const removeEducation = (id) => {
    setEducation(prev => prev.filter(edu => edu.id !== id));
  };

  const handleEducationChange = (id, field, value) => {
    setEducation(prev =>
      prev.map(edu => edu.id === id ? { ...edu, [field]: value } : edu)
    );
  };

  const handleSkillKeyDown = (e) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      const newSkill = skillInput.trim();
      if (newSkill && !skills.includes(newSkill)) {
        setSkills(prev => [...prev, newSkill]);
      }
      setSkillInput("");
    }
  };

  const removeSkill = (skillToRemove) => {
    setSkills(prev => prev.filter(s => s !== skillToRemove));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ personalInfo, experiences, education, skills });
  };

  return (
    <form onSubmit={handleSubmit}>

      {/* PERSONAL INFO */}
      <div className="card">
        <h2>📋 Personal Information</h2>
        <div className="form-grid">
          <div className="form-group">
            <label>Full Name *</label>
            <input type="text" name="fullName" value={personalInfo.fullName}
              onChange={handlePersonalChange} placeholder="Jane Smith" required />
          </div>
          <div className="form-group">
            <label>Email *</label>
            <input type="email" name="email" value={personalInfo.email}
              onChange={handlePersonalChange} placeholder="jane@example.com" required />
          </div>
          <div className="form-group">
            <label>Phone</label>
            <input type="tel" name="phone" value={personalInfo.phone}
              onChange={handlePersonalChange} placeholder="+1 (555) 000-0000" />
          </div>
          <div className="form-group">
            <label>Location</label>
            <input type="text" name="location" value={personalInfo.location}
              onChange={handlePersonalChange} placeholder="San Francisco, CA" />
          </div>
          <div className="form-group">
            <label>LinkedIn URL</label>
            <input type="text" name="linkedin" value={personalInfo.linkedin}
              onChange={handlePersonalChange} placeholder="linkedin.com/in/janesmith" />
          </div>
          <div className="form-group">
            <label>GitHub URL</label>
            <input type="text" name="github" value={personalInfo.github}
              onChange={handlePersonalChange} placeholder="github.com/janesmith" />
          </div>
          <div className="form-group full-width">
            <label>Professional Summary (optional — AI will enhance or generate)</label>
            <textarea name="summary" value={personalInfo.summary}
              onChange={handlePersonalChange} rows={3}
              placeholder="Brief career overview. Leave blank and AI will generate one from your experience." />
          </div>
        </div>
      </div>

      {/* SKILLS */}
      <div className="card">
        <h2>🛠️ Technical Skills</h2>
        <div className="form-group">
          <label>Add Skills — press Enter or comma after each skill</label>
          <div className="skills-input-area">
            {skills.map(skill => (
              <span key={skill} className="skill-tag">
                {skill}
                <button type="button" onClick={() => removeSkill(skill)}>×</button>
              </span>
            ))}
            <input
              type="text"
              value={skillInput}
              onChange={e => setSkillInput(e.target.value)}
              onKeyDown={handleSkillKeyDown}
              placeholder={skills.length === 0 ? "React, Node.js, Python, AWS..." : "Add more..."}
            />
          </div>
        </div>
      </div>

      {/* WORK EXPERIENCE */}
      <div className="card">
        <h2>💼 Work Experience</h2>
        {experiences.map((exp, index) => (
          <div key={exp.id} className="experience-entry">
            {experiences.length > 1 && (
              <button type="button" className="remove-btn" onClick={() => removeExperience(exp.id)}>×</button>
            )}
            <div className="entry-label">Position {index + 1}</div>
            <div className="form-grid">
              <div className="form-group">
                <label>Company *</label>
                <input type="text" value={exp.company}
                  onChange={e => handleExperienceChange(exp.id, "company", e.target.value)}
                  placeholder="Google" required />
              </div>
              <div className="form-group">
                <label>Job Title *</label>
                <input type="text" value={exp.title}
                  onChange={e => handleExperienceChange(exp.id, "title", e.target.value)}
                  placeholder="Software Engineer" required />
              </div>
              <div className="form-group">
                <label>Start Date</label>
                <input type="month" value={exp.startDate}
                  onChange={e => handleExperienceChange(exp.id, "startDate", e.target.value)} />
              </div>
              <div className="form-group">
                <label>End Date</label>
                {exp.current
                  ? <input type="text" value="Present" disabled />
                  : <input type="month" value={exp.endDate}
                      onChange={e => handleExperienceChange(exp.id, "endDate", e.target.value)} />
                }
              </div>
              <div className="form-group checkbox-row">
                <input type="checkbox" id={`current-${exp.id}`} checked={exp.current}
                  onChange={e => handleExperienceChange(exp.id, "current", e.target.checked)} />
                <label htmlFor={`current-${exp.id}`}>I currently work here</label>
              </div>
              <div className="form-group full-width">
                <label>What did you do? (rough notes — AI will polish into bullets)</label>
                <textarea value={exp.description}
                  onChange={e => handleExperienceChange(exp.id, "description", e.target.value)}
                  rows={4}
                  placeholder="Built REST APIs, improved DB performance by 30%, led a team of 4, shipped authentication system, reduced load time..." />
              </div>
            </div>
          </div>
        ))}
        <button type="button" className="add-btn" onClick={addExperience}>
          + Add Another Position
        </button>
      </div>

      {/* EDUCATION */}
      <div className="card">
        <h2>🎓 Education</h2>
        {education.map((edu, index) => (
          <div key={edu.id} className="experience-entry">
            {education.length > 1 && (
              <button type="button" className="remove-btn" onClick={() => removeEducation(edu.id)}>×</button>
            )}
            <div className="entry-label">Education {index + 1}</div>
            <div className="form-grid">
              <div className="form-group">
                <label>School / University *</label>
                <input type="text" value={edu.school}
                  onChange={e => handleEducationChange(edu.id, "school", e.target.value)}
                  placeholder="MIT" required />
              </div>
              <div className="form-group">
                <label>Degree</label>
                <input type="text" value={edu.degree}
                  onChange={e => handleEducationChange(edu.id, "degree", e.target.value)}
                  placeholder="Bachelor of Science" />
              </div>
              <div className="form-group">
                <label>Field of Study</label>
                <input type="text" value={edu.field}
                  onChange={e => handleEducationChange(edu.id, "field", e.target.value)}
                  placeholder="Computer Science" />
              </div>
              <div className="form-group">
                <label>GPA (optional)</label>
                <input type="text" value={edu.gpa}
                  onChange={e => handleEducationChange(edu.id, "gpa", e.target.value)}
                  placeholder="3.8 / 4.0" />
              </div>
              <div className="form-group">
                <label>Start Date</label>
                <input type="month" value={edu.startDate}
                  onChange={e => handleEducationChange(edu.id, "startDate", e.target.value)} />
              </div>
              <div className="form-group">
                <label>End Date</label>
                <input type="month" value={edu.endDate}
                  onChange={e => handleEducationChange(edu.id, "endDate", e.target.value)} />
              </div>
            </div>
          </div>
        ))}
        <button type="button" className="add-btn" onClick={addEducation}>
          + Add Another Education
        </button>
      </div>

      {/* SUBMIT */}
      <button type="submit" className="btn btn-primary" disabled={isLoading}>
        {isLoading ? "🤖 AI is crafting your resume..." : "✨ Generate My AI Resume"}
      </button>
    </form>
  );
}

export default ResumeForm;
