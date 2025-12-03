const { readFile } = require("node:fs/promises");

Promise.all([
  readFile("./archivo.txt", "utf-8"),
  readFile("./archivo2.txt", "utf-8"),
]).then(([text, secondText]) => {
  console.log("text 1:", text);
  console.log("text 2:", secondText);
});
