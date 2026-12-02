import fs from "fs";
import path from "path";

function walk(dir) {
  if (!fs.existsSync(dir)) return;
  const files = fs.readdirSync(dir);
  for (const f of files) {
    const full = path.join(dir, f);
    if (fs.statSync(full).isDirectory()) {
      if (f !== "node_modules" && f !== ".next") walk(full);
    } else if (f.endsWith(".ts") || f.endsWith(".tsx")) {
      let content = fs.readFileSync(full, "utf-8");
      if (content.includes("images.unsplash.com")) {
        content = content.replace(/https:\/\/images\.unsplash\.com\/[^"'\s\)]+/g, "/images/dummy/hero-campus.svg");
        fs.writeFileSync(full, content, "utf-8");
        console.log("Replaced unsplash in:", full);
      }
    }
  }
}

walk("/Users/muhammedsalihkm/My Work/My Works/landing page/2/src");
console.log("Folder 2 unsplash replacement complete!");

