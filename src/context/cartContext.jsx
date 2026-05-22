import { createContext, useContext, useState } from "react"

const CartContext = createContext()

export function CartProvider({ children }) {
  const [cart, setCart] = useState([])

  // ADD TO CART
  const addCart = (product) => {
    setCart((prev) => {
      const exists = prev.find((item) => item._id === product._id)

      if (exists) {
        return prev.map((item) =>
          item._id === product._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [...prev, { ...product, quantity: 1 }]
    })
  }

  // REMOVE ONE
  const removeOne = (id) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item._id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    )
  }

  // REMOVE ALL
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item._id !== id))
  }

  // TOTAL PRICE
  const getTotal = () => {
    return cart.reduce((total, item) => {
      const price = Number(item.price || 0)
      const qty = Number(item.quantity || 0)
      return total + price * qty
    }, 0)
  }

  // TOTAL ITEMS
  const getTotalItems = () => {
    return cart.reduce((total, item) => total + (item.quantity || 0), 0)
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        addCart,
        removeOne,
        removeFromCart,
        getTotal,
        getTotalItems,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)