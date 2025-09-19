const Joi = require('joi');

const productSchema = Joi.object({
  name: Joi.string().min(1).max(255).required(),
  description: Joi.string().min(1).max(255),
  price: Joi.number().positive().required(),
  stock_quantity: Joi.number().integer().min(0).default(0)
});

module.exports = productSchema;