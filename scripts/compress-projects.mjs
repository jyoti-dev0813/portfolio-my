import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const dir = path.resolve('public/projects')

for (const file of fs.readdirSync(dir).filter((name) => name.endsWith('.png'))) {
  const input = path.join(dir, file)
  const output = path.join(dir, file.replace(/\.png$/i, '.jpg'))
  await sharp(input).resize({ width: 1400, withoutEnlargement: true }).jpeg({ quality: 78, mozjpeg: true }).toFile(output)
  fs.unlinkSync(input)
  console.log(`${file} -> ${path.basename(output)} (${fs.statSync(output).size} bytes)`)
}
