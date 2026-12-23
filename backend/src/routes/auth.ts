import { Router } from 'express'
import {
    getCurrentUser,
    getCurrentUserRoles,
    login,
    logout,
    refreshAccessToken,
    register,
    updateCurrentUser,
} from '../controllers/auth'
import auth from '../middlewares/auth'
import { requireCsrfToken, sendCsrfToken } from '../middlewares/csrf'
import { loginLimiter } from '../middlewares/rateLimit'
import { validateProfileBody } from '../middlewares/requestValidations'
import {
    validateAuthentication,
    validateUserBody,
} from '../middlewares/validations'

const authRouter = Router()

authRouter.get('/user', auth, getCurrentUser)
authRouter.patch('/me', auth, validateProfileBody, updateCurrentUser)
authRouter.get('/user/roles', auth, getCurrentUserRoles)
authRouter.post('/login', loginLimiter, validateAuthentication, login)
authRouter.get('/csrf-token', sendCsrfToken)
authRouter.get('/token', requireCsrfToken, refreshAccessToken)
authRouter.get('/logout', requireCsrfToken, logout)
authRouter.post('/register', validateUserBody, register)

export default authRouter
