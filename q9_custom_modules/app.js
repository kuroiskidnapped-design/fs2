const ops = require("./fileOperations");

ops.writeFile("test.txt", "Hello World\n");
console.log("After write :", ops.readFile("test.txt"));

ops.appendFile("test.txt", "Appended line\n");
console.log("After append:", ops.readFile("test.txt"));
// Run: node app.js   (Q9)
