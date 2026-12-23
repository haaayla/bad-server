import { doubleCsrf } from 'csrf-csrf'
import { NextFunction, Request, Response } from 'express'
import { CSRF, REFRESH_TOKEN } from '../config'
import ForbiddenError from '../errors/forbidden-error'

const message = 'Недействительный CSRF-токен'

const { doubleCsrfProtection, generateCsrfToken, validateRequest } = doubleCsrf(
    {
        getSecret: () => CSRF.secret,
        getSessionIdentifier: (req) =>
            req.cookies[REFRESH_TOKEN.cookie.name] ?? '',
        cookieName: CSRF.cookie.name,
        cookieOptions: CSRF.cookie.options,
        errorConfig: { message },
    }
)

export function sendCsrfToken(req: Request, res: Response) {
    const csrfToken = generateCsrfToken(req, res)
    res.set('Cache-Control', 'no-store')
    res.json({ csrfToken })
}

export function requireCsrfToken(
    req: Request,
    _res: Response,
    next: NextFunction
) {
    if (!validateRequest(req)) {
        return next(new ForbiddenError(message))
    }
    return next()
}

export default doubleCsrfProtection
