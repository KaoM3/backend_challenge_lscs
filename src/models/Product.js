const knex = require('../db/knex'); // adjust path to your knex instance

class Product {
  static async findById(id) {
    return knex('products').where({ id }).first();
  }

  static async create(data) {
    const [id] = await knex('products').insert(data);
    return this.findById(id);
  }

  static async findAll() {
    return knex('products').select('*');
  }

  static async update(id, data) {
    const affectedRows = await knex('products').where({ id }).update(data);
    if (affectedRows === 0) return null;
    return this.findById(id);
  }

  static async delete(id) {
    return knex('products').where({ id }).del();
  }
}

module.exports = Product;