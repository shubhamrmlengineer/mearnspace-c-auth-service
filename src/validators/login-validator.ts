import { checkSchema } from 'express-validator'

// export const registerValidator = [
//     body('email').notEmpty().withMessage('Email is required!')
// ]

export default checkSchema({
    email: {
        errorMessage: 'Email is required',
        notEmpty: true,
        trim: true,
        isEmail: true,
    },
    password: {
        errorMessage: 'Password is required',
        notEmpty: true,
        trim: true,
    },
})
