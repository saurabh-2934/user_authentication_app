const Joi = require("joi");

const userValidationSchema = Joi.object({
  firstName: Joi.string().trim().min(2).max(30).required().messages({
    "string.empty": "First name is required",
    "string.min": "First name must be at least 2 characters",
  }),

  lastName: Joi.string().trim().min(2).max(30).required().messages({
    "string.empty": "Last name is required",
  }),

  email: Joi.string().trim().email().required().messages({
    "string.email": "Please enter a valid email",
    "string.empty": "Email is required",
  }),

  password: Joi.string()
    .min(6)
    .max(20)
    .required()
    .pattern(new RegExp("^[a-zA-Z0-9@#_$%^&+=]*$"))
    .messages({
      "string.pattern.base":
        "Password can contain letters, numbers and special character",
    }),

  gender: Joi.string().valid("male", "female", "others").default("male"),
});

const loginUserSchema = Joi.object({
  email: Joi.string().trim().email().required().messages({
    "string.email": "Please enter a valid email",
    "string.empty": "Email is required",
  }),

  password: Joi.string()
    .min(6)
    .max(20)
    .required()
    .pattern(new RegExp("^[a-zA-Z0-9@#_$%^&+=]*$"))
    .messages({
      "string.pattern.base":
        "Password can contain letters, numbers and special character",
    }),
});

module.exports = { userValidationSchema, loginUserSchema };
