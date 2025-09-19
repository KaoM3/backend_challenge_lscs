# Products API

A simple RESTful API to manage products, built with Node.js, Express.js, Knex.js, and MySQL.

---

## Features

- Create, Read, Update, and Delete (CRUD) operations on products
- MySQL database with Knex query builder
- Joi validation for incoming data
- Database Migrations using Knex

---

## Project Structure

```bash
src/
├── db/
│ ├── migrations/ # Directory for Knex migrations
│ └── knex.js # Knex configuration for query builder instance
├── middleware/ # Directory for custom middleware
├── models/
│ └── Product.js # Product data model with Knex queries
├── routes/
│ └── products.js # Express routes for products
├── validators/
│ └── productSchema.js # Joi validation schema for product data
├── tests/
│ └── product.http # Basic http testing
├── index.js # App entry point
├── .env # Environment variables (DB connection etc.)
├── knexfile.js # Knex configuration file for migrations and etc.
├── schema.sql # SQL script to create DB and products table
└── package.json # 
```

---

## Setup Instructions

### 1. Install dependencies

```bash
npm install
```

### 2. Configuration

Create a new `.env` file at the root directory with 
- DB_HOST=localhost
- DB_USER=your_mysql_user
- DB_PASS=your_mysql_password
- DB_NAME=lscs_challenge
- PORT=3000

### 3. Database Setup

Make sure that you have `MySQL Server` installed and running

**3.a Using schema.sql**

Open `schema.sql` via `MySQL Workbench`

Run the sql file

**3.b Using Knex Migrations**

```bash
npx migrate:latest
```

### 4. Start the development server

Ensure that `package.json` has the following script:
```json
"scripts": {
  "dev": "nodemon src/index.js"
}
```
Start the server:
```bash
npm run dev
```