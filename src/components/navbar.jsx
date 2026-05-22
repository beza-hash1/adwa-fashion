import { Link } from "react-router-dom"
import logo from "../assets/logo.png"
import { useCart } from "../context/CartContext"

export default function Navbar({ setIsCartOpen }) {
  const { getTotalItems } = useCart()

  return (
    <nav className="w-full h-16 flex items-center justify-between px-6 bg-white shadow-sm border-b">

      {/* LOGO */}
      <div className="flex items-center">
        <img
          src={logo}
          alt="logo"
          className="h-50 w-auto object-contain"
        />
      </div>

      {/* LINKS */}
      <div className="flex gap-6 text-sm font-medium">
        <Link className="hover:text-black text-gray-600" to="/">
          Home
        </Link>
        <Link className="hover:text-black text-gray-600" to="/shop">
          Shop
        </Link>
        <Link className="hover:text-black text-gray-600" to="/collections">
          Collections
        </Link>
        <Link className="hover:text-black text-gray-600" to="/ai-stylist">
          AI Stylist
        </Link>
      </div>

      {/* CART */}
      <button
        onClick={() => setIsCartOpen(true)}
        className="text-sm font-medium bg-black text-white px-3 py-1 rounded hover:opacity-80 transition"
      >
        Cart ({getTotalItems()})
      </button>

    </nav>
  )
}