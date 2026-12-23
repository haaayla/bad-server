import { rateLimit } from 'express-rate-limit'

const message = { message: 'Слишком много запросов, попробуйте позже' }

export const requestLimiter = rateLimit({
    windowMs: 10 * 1000,
    limit: 30,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message,
})

export const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    skipSuccessfulRequests: true,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message,
})
