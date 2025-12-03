const { readFile } = require("node:fs/promises");

//IIFE = Inmmediatly Invoked Function Expression
(async () => {
  console.log("Leyendo 1er archivo....");
  const text = await readFile("./archivo.txt", "utf-8");

  console.log("primer texto:", text);

  console.log("hacer cosas mientras lee....");
  console.log("Leyendo 2do archivo....");
  const text2 = await readFile("./archivo2.txt", "utf-8");

  console.log("segundo texto:", text2);
})();
