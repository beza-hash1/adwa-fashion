const mongoose = require("mongoose")
require("dotenv").config()

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Connected for seeding 🚀"))
  .catch(err => console.log(err))

const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  category: String,
  image: String,
})

const Product = mongoose.model("Product", productSchema)

const products = [
  {
    name: "Habesha Kemis",
    price: 8500,
    category: "Traditional",
    image: "https://images.unsplash.com/photo-1520975922284"
  },
  {
    name: "Modern Dress",
    price: 5800,
    category: "Modern",
    image: "https://images.unsplash.com/photo-1521335629791"
  },
  {
    name: "Men Suit",
    price: 10000,
    category: "Formal",
    image: "https://images.unsplash.com/photo-1507679799987"
  }
]

async function seedDB() {
  await Product.deleteMany()
  await Product.insertMany(products)
  console.log("Database seeded 🚀")
  mongoose.disconnect()
}

seedDB()