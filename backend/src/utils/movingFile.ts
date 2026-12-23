import { mkdir, rename } from 'fs/promises'
import { basename, join } from 'path'
import BadRequestError from '../errors/bad-request-error'

async function movingFile(imagePath: string, from: string, to: string) {
    const fileName = basename(imagePath)

    await mkdir(to, { recursive: true })
    try {
        await rename(join(from, fileName), join(to, fileName))
    } catch {
        throw new BadRequestError('Ошибка при сохранении файла')
    }
}

export default movingFile
