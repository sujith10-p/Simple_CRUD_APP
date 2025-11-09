import mongoose from "mongoose";
import express from "express";
import Product from "./models/product.model.js";
import productRouter from "./routes/product.route.js";

//middlewares
const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

//routes
app.use("/api", productRouter);


app.get("/", (req, res) => {
  res.send("Hello from Node API Server");
});

//connect to MongoDB and start the server

mongoose
  .connect(
    "mongodb+srv://parsasujithprakash10_db_user:N5jY01jedw5VuJik@backenddb.jfvru47.mongodb.net/Node-API?appName=BackendDB"
  )
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(3000, () => {
      console.log("Server is running on port 3000");
    });
  })
  .catch(() => {
    console.error("Error connecting to MongoDB:");
  });
