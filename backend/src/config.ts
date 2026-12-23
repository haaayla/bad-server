import { randomBytes } from 'crypto'
import { CookieOptions } from 'express'
import ms from 'ms'

export const { PORT = '3000' } = process.env
export const { DB_ADDRESS = 'mongodb://127.0.0.1:27017/weblarek' } = process.env
export const { ORIGIN_ALLOW = 'http://localhost:5173' } = process.env
export const COOKIE_SECURE = process.env.COOKIE_SECURE === 'true'
export const CSRF = {
    secret: process.env.CSRF_SECRET || randomBytes(32).toString('hex'),
    cookie: {
        name: '_csrf',
        options: {
            httpOnly: true,
            sameSite: 'strict',
            secure: COOKIE_SECURE,
            path: '/',
        } as CookieOptions,
    },
}
export const ACCESS_TOKEN = {
    secret:
        process.env.AUTH_ACCESS_TOKEN_SECRET || randomBytes(32).toString('hex'),
    expiry: process.env.AUTH_ACCESS_TOKEN_EXPIRY || '10m',
}
export const REFRESH_TOKEN = {
    secret:
        process.env.AUTH_REFRESH_TOKEN_SECRET ||
        randomBytes(32).toString('hex'),
    expiry: process.env.AUTH_REFRESH_TOKEN_EXPIRY || '7d',
    cookie: {
        name: 'refreshToken',
        options: {
            httpOnly: true,
            sameSite: 'lax',
            secure: COOKIE_SECURE,
            maxAge: ms(process.env.AUTH_REFRESH_TOKEN_EXPIRY || '7d'),
            path: '/',
        } as CookieOptions,
    },
}
