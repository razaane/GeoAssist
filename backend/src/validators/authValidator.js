const Joi = require("joi");

const loginSchema = Joi.object({
    email: Joi.string()
        .trim()
        .lowercase()
        .email()
        .required()
        .messages({
            "string.email": "Adresse email invalide",
            "string.empty": "Email obligatoire",
            "any.required": "Email obligatoire"
        }),

    motPass: Joi.string()
        .required()
        .messages({
            "string.empty": "Mot de passe obligatoire",
            "any.required": "Mot de passe obligatoire"
        })
}).unknown(false);

module.exports = { loginSchema };