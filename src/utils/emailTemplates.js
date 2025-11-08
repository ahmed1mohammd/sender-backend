import fs from "fs";
import path from "path";

export const getTemplate = (nationality) => {
  const isArabic = nationality?.toLowerCase().includes("egypt") || nationality?.toLowerCase().includes("arab");
  const templateFile = isArabic ? "arabic.template.html" : "english.template.html";
  const filePath = path.join(process.cwd(), "templates", templateFile);
  return fs.readFileSync(filePath, "utf8");
};
