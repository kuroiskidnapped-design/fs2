const fs = require("fs");

exports.readFile = file => fs.readFileSync(file, "utf8");
exports.writeFile = (file, data) => fs.writeFileSync(file, data);
exports.appendFile = (file, data) => fs.appendFileSync(file, data);
