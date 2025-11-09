const express = require("express");
const router = express.Router();

const {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controller/productController");

//get all products

router.get("/products", getAllProducts);

router.get("/product/:id", getProductById);

//create product

router.post("/products", createProduct);

//update product

router.put("/product/:id", updateProduct);

//delete product

router.delete("/product/:id", deleteProduct);

module.exports = router;
