const fs = require("node:fs");
console.log("Leyendo 1er archivo....");
fs.readFile("./archivo.txt", "utf-8", (error, text) => {
  console.log(text);
});

console.log("hacer cosas mientras lee....");
console.log("Leyendo 2do archivo....");
fs.readFile("./archivo2.txt", "utf-8", (error, text) => {
  console.log(text);
});
