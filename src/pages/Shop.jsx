import { useEffect, useState } from "react"
import { useCart } from "../context/CartContext"
import { useWishlist } from "../context/WishlistContext"

export default function Shop() {
  const { cart, addCart } = useCart()
  const { toggleWishlist, wishlist } = useWishlist()

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedProduct, setSelectedProduct] = useState(null)

  // FETCH PRODUCTS
  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data)
        setLoading(false)
      })
      .catch((err) => {
        console.log("API Error:", err)
        setError("Failed to load products")
        setLoading(false)
      })
  }, [])

  // FILTER LOGIC
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase())

    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  // LOADING
  if (loading) {
    return (
      <div className="p-10 text-center text-gray-500">
        Loading products...
      </div>
    )
  }

  // ERROR
  if (error) {
    return (
      <div className="p-10 text-center text-red-500">
        {error}
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">

      <h1 className="text-3xl font-bold mb-6">Shop</h1>

      {/* SEARCH */}
      <input
        type="text"
        placeholder="Search products..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full border p-3 rounded mb-4 outline-none"
      />

      {/* CATEGORY */}
      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
        className="border p-3 rounded mb-6"
      >
        <option value="All">All</option>
        <option value="Traditional">Traditional</option>
        <option value="Modern">Modern</option>
        <option value="Accessories">Accessories</option>
      </select>

      {/* CART DEBUG */}
      <p className="text-sm text-gray-500 mb-4">
        Cart Items: {cart.length}
      </p>

      {/* PRODUCTS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

        {filteredProducts.length === 0 ? (
          <p className="text-gray-500">No products found</p>
        ) : (
          filteredProducts.map((product) => {

            const isWishlisted = wishlist?.some(
              (item) => item._id === product._id
            )

            return (
              <div
                key={product._id}
                className="border rounded-xl p-4 hover:shadow-lg transition cursor-pointer"
                onClick={() => setSelectedProduct(product)}
              >

                {/* IMAGE */}
                <img
                  src={product.image}
                  className="h-52 w-full object-cover rounded mb-3"
                />

                {/* NAME */}
                <h3 className="font-bold">{product.name}</h3>

                {/* PRICE */}
                <p className="text-gray-600">
                  {product.price.toLocaleString()} ETB
                </p>

                {/* ADD TO CART */}
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    addCart(product)
                  }}
                  className="mt-3 w-full bg-black text-white py-2 rounded hover:opacity-80"
                >
                  Add To Cart
                </button>

                {/* WISHLIST BUTTON (CARD LEVEL) */}
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    toggleWishlist(product)
                  }}
                  className={`mt-2 w-full py-2 border rounded transition ${
                    isWishlisted
                      ? "bg-red-100 text-red-500 border-red-300"
                      : "hover:bg-gray-100"
                  }`}
                >
                  ❤️ Wishlist
                </button>

              </div>
            )
          })
        )}

      </div>

      {/* PRODUCT MODAL */}
      {selectedProduct && (
        <div
          className="fixed inset-0 bg-black/60 flex items-center justify-center z-50"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="bg-white w-[520px] rounded-xl p-6"
            onClick={(e) => e.stopPropagation()}
          >

            <img
              src={selectedProduct.image}
              className="w-full h-72 object-cover rounded"
            />

            <h2 className="text-2xl font-bold mt-4">
              {selectedProduct.name}
            </h2>

            <p className="text-gray-600 text-lg mt-1">
              {selectedProduct.price.toLocaleString()} ETB
            </p>

            <p className="text-gray-500 text-sm mt-3">
              Premium Ethiopian fashion piece designed for modern and traditional styling.
            </p>

            <div className="flex gap-3 mt-5">

              {/* CART */}
              <button
                onClick={() => addCart(selectedProduct)}
                className="flex-1 bg-black text-white py-3 rounded"
              >
                Add To Cart
              </button>

              {/* WISHLIST (FIXED) */}
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  toggleWishlist(selectedProduct)
                }}
                className="px-4 border rounded hover:bg-gray-100"
              >
                ❤️
              </button>

            </div>

          </div>
        </div>
      )}

    </div>
  )
}