// Rebuild the public, tagged PDFs from the editable HTML sources.
const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { chromium } = require("playwright");

const variants = [
  ["resume.html", "Meet_Dhamecha_Resume.pdf"],
  ["resume-backend.html", "Meet_Dhamecha_Python_Backend_Resume.pdf"],
];

(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    for (const [source, filename] of variants) {
      await page.goto(pathToFileURL(path.join(__dirname, source)).href);
      const loaded = await page.evaluate(async () => {
        await document.fonts.ready;
        return [...document.fonts].some(font => font.family === "Inter" && font.status === "loaded");
      });
      if (!loaded) throw new Error("Inter font failed to load for " + source);
      const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true, tagged: true });
      const pages = (pdf.toString("latin1").match(/\/Type\s*\/Page\b/g) || []).length;
      if (pages !== 2) throw new Error(source + " rendered " + pages + " pages; expected two.");
      fs.writeFileSync(path.join(__dirname, "..", "public", filename), pdf);
      console.log(filename + " · " + pages + " pages");
    }
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
