import { randomUUID } from 'crypto'
import { Request, Express } from 'express'
import multer, { FileFilterCallback } from 'multer'
import { mkdirSync } from 'fs'
import { join } from 'path'

type DestinationCallback = (error: Error | null, destination: string) => void
type FileNameCallback = (error: Error | null, filename: string) => void

export const fileSizeLimits = {
    min: 2 * 1024,
    max: 10 * 1024 * 1024,
}

export const imageTypes: Record<string, { extension: string; format: string }> =
    {
        'image/png': { extension: '.png', format: 'png' },
        'image/jpg': { extension: '.jpg', format: 'jpeg' },
        'image/jpeg': { extension: '.jpg', format: 'jpeg' },
        'image/gif': { extension: '.gif', format: 'gif' },
        'image/svg+xml': { extension: '.svg', format: 'svg' },
    }

const storage = multer.diskStorage({
    destination: (
        _req: Request,
        _file: Express.Multer.File,
        cb: DestinationCallback
    ) => {
        const destinationPath = join(
            __dirname,
            process.env.UPLOAD_PATH_TEMP
                ? `../public/${process.env.UPLOAD_PATH_TEMP}`
                : '../public'
        )

        mkdirSync(destinationPath, { recursive: true })

        cb(null, destinationPath)
    },

    filename: (
        _req: Request,
        file: Express.Multer.File,
        cb: FileNameCallback
    ) => {
        cb(null, `${randomUUID()}${imageTypes[file.mimetype].extension}`)
    },
})

const fileFilter = (
    _req: Request,
    file: Express.Multer.File,
    cb: FileFilterCallback
) => {
    if (!Object.prototype.hasOwnProperty.call(imageTypes, file.mimetype)) {
        return cb(null, false)
    }

    return cb(null, true)
}

export default multer({
    storage,
    fileFilter,
    limits: { fileSize: fileSizeLimits.max, files: 1, fields: 5 },
})
