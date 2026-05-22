import Navbar from "../components/Navbar"
import { useState } from "react"
import { useCart } from "../context/CartContext"
import CartSidebar from "../components/CartSidebar"

export default function MainLayout({ children }) {
  const { cart } = useCart()
  const [isCartOpen, setIsCartOpen] = useState(false)

  return (
    <div className="min-h-screen flex flex-col bg-white">

      {/* NAVBAR */}
      <Navbar
        setIsCartOpen={setIsCartOpen}
        cartCount={cart.reduce(
          (total, item) => total + item.quantity,
          0
        )}
      />

      {/* PAGE CONTENT */}
      <main className="flex-1">
        {children}
      </main>

      {/* CART SIDEBAR */}
      <CartSidebar
       isOpen={isCartOpen}
        setIsCartOpen={setIsCartOpen}
      />
      
    </div>
  )
}