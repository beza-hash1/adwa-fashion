import { useCart } from "../context/CartContext"
import { useNavigate } from "react-router-dom"

export default function CartSidebar({ isOpen, setIsCartOpen }) {
  const cartData = useCart()

  // SAFE ACCESS
  const cart = cartData?.cart || []
  const addCart = cartData?.addCart
  const removeOne = cartData?.removeOne
  const removeFromCart = cartData?.removeFromCart
  const navigate = useNavigate()

  // SAFE TOTAL CALCULATION
  const total = cart.reduce((sum, item) => {
    return sum + (item.price || 0) * (item.quantity || 0)
  }, 0)

  return (
    <>
      {/* OVERLAY */}
      <div
        onClick={() => setIsCartOpen(false)}
        className={`fixed inset-0 bg-black/40 z-40 transition duration-300 ${
          isOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible"
        }`}
      />

      {/* SIDEBAR */}
      <div
        className={`fixed top-0 right-0 h-full w-[380px] bg-white z-50 shadow-2xl transition-transform duration-300 flex flex-col ${
          isOpen
            ? "translate-x-0"
            : "translate-x-full"
        }`}
      >

        {/* HEADER */}
        <div className="flex justify-between items-center p-5 border-b">

          <h2 className="text-xl font-bold">
            Shopping Cart
          </h2>

          <button
            onClick={() => setIsCartOpen(false)}
            className="text-2xl hover:opacity-60"
          >
            ✕
          </button>

        </div>

        {/* CART CONTENT */}
        <div className="flex-1 overflow-y-auto p-5">

          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center">

              <p className="text-5xl mb-4">
                🛍️
              </p>

              <h3 className="font-semibold text-lg">
                Your cart is empty
              </h3>

              <p className="text-gray-500 text-sm mt-2">
                Add products to begin shopping
              </p>

            </div>
          ) : (
            <div className="space-y-4">

              {cart.map((item) => (
                <div
                  key={item._id}
                  className="border rounded-xl p-3 flex gap-3"
                >

                  {/* IMAGE */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded-lg"
                  />

                  {/* PRODUCT INFO */}
                  <div className="flex-1">

                    <h3 className="font-semibold">
                      {item.name}
                    </h3>

                    <p className="text-gray-500 text-sm mt-1">
                      {Number(item.price).toLocaleString()} ETB
                    </p>

                    {/* QUANTITY */}
                    <div className="flex items-center gap-2 mt-3">

                      <button
                        onClick={() => removeOne(item._id)}
                        className="w-7 h-7 border rounded hover:bg-gray-100"
                      >
                        -
                      </button>

                      <span className="text-sm font-medium">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => addCart(item)}
                        className="w-7 h-7 border rounded hover:bg-gray-100"
                      >
                        +
                      </button>

                    </div>

                    {/* REMOVE */}
                    <button
                      onClick={() => removeFromCart(item._id)}
                      className="text-red-500 text-xs mt-3 hover:underline"
                    >
                      Remove
                    </button>

                  </div>

                </div>
              ))}

            </div>
          )}

        </div>

        {/* FOOTER */}
        <div className="border-t p-5 bg-white">

          <div className="flex justify-between items-center mb-4">

            <span className="font-semibold text-lg">
              Total
            </span>

            <span className="font-bold text-xl">
              {total.toLocaleString()} ETB
            </span>

          </div>

          <button
  onClick={() => {
    setIsCartOpen(false)
    navigate("/checkout")
  }}
  className="w-full bg-black text-white py-3 rounded-lg hover:opacity-85 transition"
>
  Proceed to Checkout
</button>
        </div>

      </div>
    </>
  )
}