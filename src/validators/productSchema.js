const Joi = require('joi');

const updateProductSchema = Joi.object({
  name: Joi.string().min(1).max(255).required(),
  description: Joi.string().min(1).max(255).required(),
  price: Joi.number().positive().required(),
  stock_quantity: Joi.number().integer().min(0).required(),
});

const patchProductSchema = Joi.object({
  name: Joi.string().min(1).max(255),
  description: Joi.string().min(1).max(255),
  price: Joi.number().positive(),
  stock_quantity: Joi.number().integer().min(0),
}).min(1); 

const createProductSchema = Joi.object({
  name: Joi.string().min(1).max(255).required(),
  description: Joi.string().min(1).max(255),
  price: Joi.number().positive().required(),
  stock_quantity: Joi.number().integer().min(0).default(0),
});

module.exports = {
  createProductSchema,
  updateProductSchema,
  patchProductSchema,
};
