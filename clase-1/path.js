const path = require('node:path')
// conocer como es la barra de las rutas del SO
console.log(path.sep)

// unir rutas con path.join
const filePath = path.join('content', 'subfolder', 'test.txt')
console.log(filePath)

// conocer la extension
const extension = path.extname('image.jpg')
console.log(extension)
