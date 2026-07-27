const fs = require("fs");
const path = require("path");

const source = path.join(__dirname, "..", "src", "report", "templates");
const destination = path.join(__dirname, "..", "dist", "report", "templates");

fs.mkdirSync(destination, { recursive: true });
for (const file of fs.readdirSync(source)) {
  if (file.endsWith(".hbs")) fs.copyFileSync(path.join(source, file), path.join(destination, file));
}
