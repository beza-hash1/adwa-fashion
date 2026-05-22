const express = require("express")
const cors = require("cors")
const mongoose = require("mongoose")
require("dotenv").config()

const app = express()

// middleware
app.use(cors())
app.use(express.json())

// ----------------------
// 1. CONNECT TO MONGODB
// ----------------------
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected 🚀"))
  .catch((err) => console.log("MongoDB error:", err))

// ----------------------
// 2. PRODUCT MODEL
// ----------------------
const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  category: String,
  image: String,
})

const Product = mongoose.model("Product", productSchema)

// ----------------------
// 3. ROUTES
// ----------------------

// test route
app.get("/", (req, res) => {
  res.send("Adwa Fashion API is running 🚀")
})

// GET ALL PRODUCTS (FROM DATABASE)
app.get("/api/products", async (req, res) => {
  try {
    const products = await Product.find()
    res.json(products)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// ADD PRODUCT (FOR FUTURE ADMIN PANEL)
app.post("/api/products", async (req, res) => {
  try {
    const newProduct = new Product(req.body)
    await newProduct.save()
    res.json(newProduct)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// ----------------------
// 4. START SERVER
// ----------------------
const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})