import { Express, NextFunction, Request, Response } from 'express'
import { unlink } from 'fs/promises'
import { constants } from 'http2'
import { basename } from 'path'
import sharp from 'sharp'
import BadRequestError from '../errors/bad-request-error'
import { fileSizeLimits, imageTypes } from '../middlewares/file'

const isRealImage = async (file: Express.Multer.File) => {
    try {
        const { format } = await sharp(file.path).metadata()
        return format === imageTypes[file.mimetype].format
    } catch {
        return false
    }
}

export const uploadFile = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    if (!req.file) {
        return next(new BadRequestError('Файл не загружен'))
    }
    try {
        const isTooSmall = req.file.size < fileSizeLimits.min
        if (isTooSmall || !(await isRealImage(req.file))) {
            await unlink(req.file.path)
            return next(
                new BadRequestError(
                    isTooSmall
                        ? 'Файл должен быть не меньше 2 КБ'
                        : 'Файл не является изображением'
                )
            )
        }

        const fileName = process.env.UPLOAD_PATH
            ? `/${process.env.UPLOAD_PATH}/${req.file.filename}`
            : `/${req.file.filename}`
        return res.status(constants.HTTP_STATUS_CREATED).send({
            fileName,
            originalName: basename(req.file.originalname).slice(-200),
        })
    } catch (error) {
        return next(error)
    }
}

export default {}
