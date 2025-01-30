import fs from 'fs'
import path from 'path'

// Укажите корневую папку, из которой удаляем все подпапки
const distPath = path.resolve('dist')

// Проверяем, существует ли `dist/`
if (fs.existsSync(distPath)) {
  // Читаем содержимое `dist/`
  fs.readdirSync(distPath).forEach((file) => {
    const fullPath = path.join(distPath, file)

    // Удаляем только папки
    if (fs.statSync(fullPath).isDirectory()) {
      fs.rmSync(fullPath, { recursive: true, force: true })
    }
  })

  console.log('All folders inside "dist/" have been deleted.')
} else {
  console.log('"dist/" folder does not exist.')
}
