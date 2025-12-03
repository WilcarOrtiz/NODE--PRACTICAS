const fs = require("node:fs/promises");
console.log("Leyendo 1er archivo....");
fs.readFile("./archivo.txt", "utf-8").then((text) => {
  console.log("primer texto:", text);
});

console.log("hacer cosas mientras lee....");
console.log("Leyendo 2do archivo....");
fs.readFile("./archivo2.txt", "utf-8").then((text) => {
  console.log("segundo texto:", text);
});

//! podemos pasar de callback a promise

//const { promisify } = require("node:util");
//const readFilePromise = promisify(fs.readFile); //puedes utilizarlo como si fuera una promesa normal
