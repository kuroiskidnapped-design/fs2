 const EventEmitter = require("events");
const emitter = new EventEmitter();

function greet(name) { console.log("Hello, " + name); }

emitter.on("greet", greet);          // add listener
console.log("Listeners left:", emitter.listenerCount("greet"));
emitter.emit("greet", "Koushik");    // triggers listener
console.log("Listeners left:", emitter.listenerCount("greet"));
emitter.off("greet", greet);   // remove listener
console.log("Listeners left:", emitter.listenerCount("greet"));
emitter.removeListener("greet", greet);   // remove listener
console.log("Listeners left:", emitter.listenerCount("greet"));
emitter.emit("greet", "Koushik");    // nothing happens now
