const fs = require("fs");
const path = require("path");

const srcDir = path.join(__dirname, "src");
const distDir = path.join(__dirname, "dist");

if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir);
}

fs.copyFileSync(path.join(srcDir, "index.html"), path.join(distDir, "index.html"));

const css = fs.readFileSync(path.join(srcDir, "style.css"), "utf8");
fs.writeFileSync(path.join(distDir, "style.css"), css.replace(/\s+/g, " ").trim());

const js = fs.readFileSync(path.join(srcDir, "app.js"), "utf8");
fs.writeFileSync(path.join(distDir, "app.js"), js.replace(/\s+/g, " ").trim());

console.log("Build completed successfully!");