const puppeteer = require("puppeteer");
const { generateResumeHTML } = require("../templates/resumeTemplate");

async function generatePDF(resumeData) {
  const html = generateResumeHTML(resumeData);
  let browser = null;

  try {
    browser = await puppeteer.launch({
      headless: "new",
      args: [
        "--no-sandbox",
        "--disable-setuid-sandbox",
        "--disable-dev-shm-usage",
        "--disable-gpu"
      ]
    });

    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: "networkidle0" });

    const pdfBuffer = await page.pdf({
      format: "A4",
      margin: { top: "0.4in", right: "0.4in", bottom: "0.4in", left: "0.4in" },
      printBackground: true
    });

    console.log(`✅ PDF generated (${Math.round(pdfBuffer.length / 1024)}KB)`);
    return pdfBuffer;

  } finally {
    if (browser) {
      await browser.close();
      console.log("🔒 Browser closed");
    }
  }
}

module.exports = { generatePDF };
