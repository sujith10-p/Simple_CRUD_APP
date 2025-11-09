# Simple CRUD API App

This project is a simple CRUD (Create, Read, Update, Delete) API application built with Node.js and Express. It demonstrates basic RESTful operations for managing products.

## Features
- Create a new product
- Read product details
- Update product information
- Delete a product

## Project Structure
- `index.js`: Entry point of the application
- `controller/`: Contains product controller logic
- `models/`: Defines the product data model
- `routes/`: Handles product-related routes

## Getting Started
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the server:
   ```bash
   node index.js
   ```
3. Use an API client (like Postman) to interact with the endpoints.

## Endpoints
- `POST /products` - Create a product
- `GET /products` - List all products
- `GET /products/:id` - Get a product by ID
- `PUT /products/:id` - Update a product
- `DELETE /products/:id` - Delete a product

## License
MIT
