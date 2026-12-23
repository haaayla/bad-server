import { Joi, celebrate } from 'celebrate'

export const plainTextRegExp = /^[^<>]*$/

export const imagePathRegExp = /^\/(?:[\w-]+\/)?[\w-]+\.(?:png|jpe?g|gif|svg)$/i

export const phoneRegExp = /^\+?\(?\d[\d\s()-]{4,22}$/

export const objectId = Joi.string().hex().length(24).messages({
    'string.hex': 'Невалидный id',
    'string.length': 'Невалидный id',
})

export enum PaymentType {
    Card = 'card',
    Online = 'online',
}

// валидация id
export const validateOrderBody = celebrate({
    body: Joi.object().keys({
        items: Joi.array().items(objectId).min(1).max(100).required().messages({
            'array.min': 'Не указаны товары',
            'any.required': 'Не указаны товары',
        }),
        payment: Joi.string()
            .valid(...Object.values(PaymentType))
            .required()
            .messages({
                'string.valid':
                    'Указано не валидное значение для способа оплаты, возможные значения - "card", "online"',
                'string.empty': 'Не указан способ оплаты',
            }),
        email: Joi.string().max(254).email().required().messages({
            'string.empty': 'Не указан email',
        }),
        phone: Joi.string().max(25).pattern(phoneRegExp).required().messages({
            'string.empty': 'Не указан телефон',
        }),
        address: Joi.string()
            .max(200)
            .pattern(plainTextRegExp)
            .required()
            .messages({
                'string.empty': 'Не указан адрес',
            }),
        total: Joi.number().min(0).required().messages({
            'string.empty': 'Не указана сумма заказа',
        }),
        comment: Joi.string().max(1000).optional().allow(''),
    }),
})

// валидация товара.
// name и link - обязательные поля, name - от 2 до 30 символов, link - валидный url
export const validateProductBody = celebrate({
    body: Joi.object().keys({
        title: Joi.string()
            .required()
            .min(2)
            .max(30)
            .pattern(plainTextRegExp)
            .messages({
                'string.min': 'Минимальная длина поля "name" - 2',
                'string.max': 'Максимальная длина поля "name" - 30',
                'string.empty': 'Поле "title" должно быть заполнено',
            }),
        image: Joi.object().keys({
            fileName: Joi.string().max(200).pattern(imagePathRegExp).required(),
            originalName: Joi.string().max(200).required(),
        }),
        category: Joi.string()
            .max(30)
            .pattern(plainTextRegExp)
            .required()
            .messages({
                'string.empty': 'Поле "category" должно быть заполнено',
            }),
        description: Joi.string()
            .max(1000)
            .pattern(plainTextRegExp)
            .required()
            .messages({
                'string.empty': 'Поле "description" должно быть заполнено',
            }),
        price: Joi.number().min(0).max(1000000000).allow(null),
    }),
})

export const validateProductUpdateBody = celebrate({
    body: Joi.object().keys({
        title: Joi.string().min(2).max(30).pattern(plainTextRegExp).messages({
            'string.min': 'Минимальная длина поля "name" - 2',
            'string.max': 'Максимальная длина поля "name" - 30',
        }),
        image: Joi.object().keys({
            fileName: Joi.string().max(200).pattern(imagePathRegExp).required(),
            originalName: Joi.string().max(200).required(),
        }),
        category: Joi.string().max(30).pattern(plainTextRegExp),
        description: Joi.string().max(1000).pattern(plainTextRegExp),
        price: Joi.number().min(0).max(1000000000).allow(null),
    }),
})

export const validateObjId = celebrate({
    params: Joi.object().keys({
        productId: objectId.required(),
    }),
})

export const validateUserBody = celebrate({
    body: Joi.object().keys({
        name: Joi.string().min(2).max(30).pattern(plainTextRegExp).messages({
            'string.min': 'Минимальная длина поля "name" - 2',
            'string.max': 'Максимальная длина поля "name" - 30',
        }),
        password: Joi.string().min(6).max(72, 'utf8').required().messages({
            'string.empty': 'Поле "password" должно быть заполнено',
        }),
        email: Joi.string()
            .max(254)
            .required()
            .email()
            .message('Поле "email" должно быть валидным email-адресом')
            .messages({
                'string.empty': 'Поле "email" должно быть заполнено',
            }),
    }),
})

export const validateAuthentication = celebrate({
    body: Joi.object().keys({
        email: Joi.string()
            .max(254)
            .required()
            .email()
            .message('Поле "email" должно быть валидным email-адресом')
            .messages({
                'string.required': 'Поле "email" должно быть заполнено',
            }),
        password: Joi.string().max(72, 'utf8').required().messages({
            'string.empty': 'Поле "password" должно быть заполнено',
        }),
    }),
})
