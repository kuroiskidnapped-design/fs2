const readline = require("readline");
const fs = require("fs");

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

rl.question("Enter some text: ", text => {
  fs.appendFile("output.txt", text + "\n", err => {
    if (err) throw err;
    console.log("Saved to output.txt");
    rl.close();
  });
});
// Run: node q8_console_to_file.js
