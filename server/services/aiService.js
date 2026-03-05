const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

function sanitizeInput(text) {
  if (!text) return text;
  return text
    .replace(/ignore (all )?previous instructions?/gi, "")
    .replace(/you are now/gi, "")
    .slice(0, 2000);
}

function buildResumePrompt(data) {
  const { personalInfo, experiences, education, skills } = data;

  const experienceText = experiences
    .filter(exp => exp.company && exp.title)
    .map((exp, index) => `
Experience ${index + 1}:
- Company: ${sanitizeInput(exp.company)}
- Title: ${sanitizeInput(exp.title)}
- Duration: ${exp.startDate || "Unknown"} to ${exp.current ? "Present" : (exp.endDate || "Unknown")}
- Description: "${sanitizeInput(exp.description) || "No description provided"}"
    `.trim())
    .join("\n\n");

  const educationText = education
    .filter(edu => edu.school)
    .map(edu => `
- School: ${sanitizeInput(edu.school)}
- Degree: ${sanitizeInput(edu.degree) || "Not specified"} in ${sanitizeInput(edu.field) || "Not specified"}
- GPA: ${edu.gpa || "Not provided"}
    `.trim())
    .join("\n\n");

  const skillsList = skills.length > 0
    ? skills.map(s => sanitizeInput(s)).join(", ")
    : "Not provided";

  return `You are a professional resume writer. Transform this information into a polished resume.

PERSONAL INFO:
- Name: ${personalInfo.fullName}
- Email: ${personalInfo.email}
- Phone: ${personalInfo.phone || "Not provided"}
- Location: ${personalInfo.location || "Not provided"}
- LinkedIn: ${personalInfo.linkedin || "Not provided"}
- GitHub: ${personalInfo.github || "Not provided"}
- Summary: "${sanitizeInput(personalInfo.summary) || "Generate one"}"

WORK EXPERIENCE:
${experienceText || "No experience provided"}

EDUCATION:
${educationText || "No education provided"}

SKILLS: ${skillsList}

INSTRUCTIONS:
1. Write a compelling 2-3 sentence professional summary
2. For each job write 3-4 bullet points starting with action verbs with metrics
3. Professional tone, no first person

Respond ONLY with this exact JSON structure, no extra text:
{
  "personalInfo": {
    "fullName": "string",
    "email": "string",
    "phone": "string",
    "location": "string",
    "linkedin": "string",
    "github": "string",
    "summary": "string"
  },
  "experiences": [
    {
      "company": "string",
      "title": "string",
      "startDate": "string",
      "endDate": "string",
      "bullets": ["string", "string", "string"]
    }
  ],
  "education": [
    {
      "school": "string",
      "degree": "string",
      "field": "string",
      "startDate": "string",
      "endDate": "string",
      "gpa": "string"
    }
  ],
  "skills": ["string"]
}`;
}

async function generateResumeWithAI(data) {
  const prompt = buildResumePrompt(data);
  console.log(`🤖 Sending prompt to Groq (${prompt.length} chars)...`);

  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.7,
    max_tokens: 2000
  });

  const rawText = completion.choices[0].message.content;
  console.log("✅ Received AI response from Groq");

  let resumeData;

  try {
    resumeData = JSON.parse(rawText);
  } catch {
    console.log("⚠️ Extracting JSON...");
    const jsonMatch = rawText.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
    if (jsonMatch) {
      resumeData = JSON.parse(jsonMatch[1]);
    } else {
      const startIndex = rawText.indexOf("{");
      const endIndex = rawText.lastIndexOf("}");
      if (startIndex !== -1 && endIndex !== -1) {
        resumeData = JSON.parse(rawText.substring(startIndex, endIndex + 1));
      } else {
        throw new Error("Could not parse AI response as JSON");
      }
    }
  }

  if (!resumeData.personalInfo || !resumeData.experiences) {
    throw new Error("AI response missing required fields");
  }

  return resumeData;
}

module.exports = { generateResumeWithAI };