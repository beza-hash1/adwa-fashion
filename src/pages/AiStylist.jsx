import { useState } from "react"
import { products } from "../data/products"
import { useCart } from "../context/CartContext"

export default function AiStylist() {
  const { addCart } = useCart()

  const [occasion, setOccasion] = useState("All")
  const [style, setStyle] = useState("All")

  // SIMPLE RECOMMENDATION LOGIC
  const recommended = products.filter((product) => {
    const matchStyle =
      style === "All" || product.category === style

    // simple mapping logic for occasion
    const matchOccasion =
      occasion === "All" ||
      (occasion === "Wedding" && product.category === "Traditional") ||
      (occasion === "Office" && product.category === "Modern") ||
      (occasion === "Casual") ||
      (occasion === "Party")

    return matchStyle && matchOccasion
  })

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">

      <h1 className="text-3xl font-bold mb-6">
        AI Stylist
      </h1>

      {/* OCCASION */}
      <select
        value={occasion}
        onChange={(e) => setOccasion(e.target.value)}
        className="border p-3 rounded mr-4"
      >
        <option value="All">All Occasions</option>
        <option value="Wedding">Wedding</option>
        <option value="Office">Office</option>
        <option value="Casual">Casual</option>
        <option value="Party">Party</option>
      </select>

      {/* STYLE */}
      <select
        value={style}
        onChange={(e) => setStyle(e.target.value)}
        className="border p-3 rounded"
      >
        <option value="All">All Styles</option>
        <option value="Traditional">Traditional</option>
        <option value="Modern">Modern</option>
        <option value="Accessories">Accessories</option>
      </select>

      {/* RESULTS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-8">

        {recommended.length === 0 ? (
          <p className="text-gray-500">
            No recommendations found
          </p>
        ) : (
          recommended.map((product) => (
            <div
              key={product.id}
              className="border rounded-xl p-4 hover:shadow-lg transition"
            >

              <img
                src={product.image}
                className="h-52 w-full object-cover rounded mb-3"
              />

              <h3 className="font-bold">
                {product.name}
              </h3>

              <p className="text-gray-600">
                {product.price.toLocaleString()} ETB
              </p>

              <button
                onClick={() => addCart(product)}
                className="mt-3 w-full bg-black text-white py-2 rounded hover:opacity-80"
              >
                Add To Cart
              </button>

            </div>
          ))
        )}

      </div>

    </div>
  )
}