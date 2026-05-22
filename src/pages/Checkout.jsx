import { useCart } from "../context/CartContext"

export default function Checkout() {
  const { cart } = useCart()

  const total = cart.reduce((sum, item) => {
    return sum + item.price * item.quantity
  }, 0)

  return (
    <div className="max-w-6xl mx-auto px-6 py-10 grid md:grid-cols-2 gap-10">

      {/* LEFT */}
      <div>

        <h1 className="text-3xl font-bold mb-6">
          Checkout
        </h1>

        <form className="space-y-4">

          <input
            type="text"
            placeholder="Full Name"
            className="w-full border p-3 rounded-lg outline-none"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="w-full border p-3 rounded-lg outline-none"
          />

          <input
            type="text"
            placeholder="Phone Number"
            className="w-full border p-3 rounded-lg outline-none"
          />

          <input
            type="text"
            placeholder="City"
            className="w-full border p-3 rounded-lg outline-none"
          />

          <textarea
            placeholder="Shipping Address"
            rows="4"
            className="w-full border p-3 rounded-lg outline-none"
          />

        </form>

      </div>

      {/* RIGHT */}
      <div className="bg-gray-50 p-6 rounded-2xl h-fit">

        <h2 className="text-2xl font-bold mb-6">
          Order Summary
        </h2>

        <div className="space-y-4">

          {cart.length === 0 ? (
            <p className="text-gray-500">
              Your cart is empty
            </p>
          ) : (
            cart.map((item) => (
              <div
                key={item._id}
                className="flex justify-between border-b pb-3"
              >

                <div>
                  <h3 className="font-medium">
                    {item.name}
                  </h3>

                  <p className="text-sm text-gray-500">
                    Qty: {item.quantity}
                  </p>
                </div>

                <p className="font-semibold">
                  {(item.price * item.quantity).toLocaleString()} ETB
                </p>

              </div>
            ))
          )}

        </div>

        {/* TOTAL */}
        <div className="flex justify-between items-center mt-6 text-xl font-bold">

          <span>Total</span>

          <span>
            {total.toLocaleString()} ETB
          </span>

        </div>

        {/* BUTTON */}
        <button
          className="w-full bg-black text-white py-4 rounded-xl mt-6 hover:opacity-85 transition"
        >
          Place Order
        </button>

      </div>

    </div>
  )
}