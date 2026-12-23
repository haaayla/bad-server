import { Joi, Segments, celebrate } from 'celebrate'
import { StatusType } from '../models/order'
import { objectId, phoneRegExp, plainTextRegExp } from './validations'

const pageSize = (max: number) =>
    Joi.number()
        .integer()
        .min(1)
        .custom((value: number) => Math.min(value, max))

const page = Joi.number().integer().min(1).max(100000)
const search = Joi.string().max(100).allow('')
const amount = Joi.number().min(0).allow('')
const date = Joi.date().iso().allow('')
const sortOrder = Joi.string().valid('asc', 'desc')

export const validateProductsQuery = celebrate({
    [Segments.QUERY]: Joi.object().keys({
        page,
        limit: pageSize(20),
    }),
})

export const validateOrdersQuery = celebrate({
    [Segments.QUERY]: Joi.object().keys({
        page,
        limit: pageSize(10),
        sortField: Joi.string().valid(
            'createdAt',
            'totalAmount',
            'orderNumber',
            'status'
        ),
        sortOrder,
        status: Joi.string()
            .valid(...Object.values(StatusType))
            .allow(''),
        totalAmountFrom: amount,
        totalAmountTo: amount,
        orderDateFrom: date,
        orderDateTo: date,
        search,
    }),
})

export const validateUserOrdersQuery = celebrate({
    [Segments.QUERY]: Joi.object().keys({
        page,
        limit: pageSize(10),
        search,
    }),
})

export const validateCustomersQuery = celebrate({
    [Segments.QUERY]: Joi.object().keys({
        page,
        limit: pageSize(10),
        sortField: Joi.string().valid(
            'createdAt',
            'totalAmount',
            'orderCount',
            'lastOrderDate',
            'name'
        ),
        sortOrder,
        registrationDateFrom: date,
        registrationDateTo: date,
        lastOrderDateFrom: date,
        lastOrderDateTo: date,
        totalAmountFrom: amount,
        totalAmountTo: amount,
        orderCountFrom: amount,
        orderCountTo: amount,
        search,
    }),
})

export const validateProfileBody = celebrate({
    [Segments.BODY]: Joi.object().keys({
        name: Joi.string().min(2).max(30).pattern(plainTextRegExp),
        email: Joi.string().max(254).email(),
        phone: Joi.string().max(25).pattern(phoneRegExp),
    }),
})

export const validateOrderStatusBody = celebrate({
    [Segments.BODY]: Joi.object().keys({
        status: Joi.string()
            .valid(...Object.values(StatusType))
            .required(),
    }),
})

export const validateIdParam = celebrate({
    [Segments.PARAMS]: Joi.object().keys({
        id: objectId.required(),
    }),
})
