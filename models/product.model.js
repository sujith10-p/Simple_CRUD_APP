const { Timestamp } = require('mongodb');
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String, 
    required: [true, "Please enter a product name"],
  },

  quantity: {
    type: Number,
    required: true,
    default: 0,
  },

  price: {
    type: Number,
    required: true,
    default: 0.0,
  },

  image: {
    type: String,
    required: false,
  },

  Timestamp: {
    type: Date,
    default: Date.now,
  },

});

const Product = mongoose.model("Product", productSchema);

module.exports = Product;

