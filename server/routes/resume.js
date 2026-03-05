const express = require("express");
const router = express.Router();
const { generateResumeWithAI } = require("../services/aiService");
const { generatePDF } = require("../services/pdfService");

// POST /api/resume/generate
router.post("/generate", async (req, res) => {
  try {
    const { personalInfo, experiences, education, skills } = req.body;

    if (!personalInfo || !personalInfo.fullName) {
      return res.status(400).json({ error: "Full name is required" });
    }
    if (!personalInfo.email) {
      return res.status(400).json({ error: "Email is required" });
    }

    console.log(`📝 Generating resume for: ${personalInfo.fullName}`);

    const resumeContent = await generateResumeWithAI({
      personalInfo,
      experiences,
      education,
      skills
    });

    res.status(200).json({ success: true, resume: resumeContent });

  } catch (error) {
    console.error("Error generating resume:", error.message);
    res.status(500).json({ error: "Failed to generate resume", details: error.message });
  }
});

// POST /api/resume/download
router.post("/download", async (req, res) => {
  try {
    const { resume } = req.body;
    if (!resume) return res.status(400).json({ error: "Resume data is required" });

    console.log("📄 Generating PDF...");
    const pdfBuffer = await generatePDF(resume);

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${resume.personalInfo.fullName.replace(/\s+/g, "_")}_Resume.pdf"`
    );
    res.send(pdfBuffer);

  } catch (error) {
    console.error("Error generating PDF:", error.message);
    res.status(500).json({ error: "Failed to generate PDF" });
  }
});

module.exports = router;
