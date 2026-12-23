import { Error as MongooseError } from 'mongoose'
import BadRequestError from '../errors/bad-request-error'
import ConflictError from '../errors/conflict-error'

export default function toUserSaveError(error: unknown) {
    if (error instanceof MongooseError.ValidationError) {
        return new BadRequestError(error.message)
    }
    if (error instanceof Error && error.message.includes('E11000')) {
        return new ConflictError('Пользователь с таким email уже существует')
    }
    return error
}
