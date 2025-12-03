const pc = require('picocolors')

const fs = require('node:fs/promises')
const path = require('node:path')
const folder = process.argv[2] ?? '.'

async function ls (folder) {
  let files
  try {
    files = await fs.readdir(folder)
  } catch (error) {
    process.exit(1)
  }

  const filePromise = files.map(async (file) => {
    const filePath = path.join(folder, file)
    let Stats
    try {
      Stats = await fs.stat(filePath) // stast - da la informacion de dir o arch
    } catch (error) {
      process.exit(1)
    }

    const isDirectory = Stats.isDirectory()
    const fileModified = Stats.mtime.toLocaleString()

    return `${pc.blue(isDirectory)} , ${pc.yellow(fileModified)}`
  })

  const fileInfo = await Promise.all(filePromise)

  fileInfo.forEach((fichero) => console.log(fichero))
}

ls(folder)
