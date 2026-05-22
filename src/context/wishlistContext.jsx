import { createContext, useContext, useEffect, useState } from "react"

const WishlistContext = createContext()

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem("wishlist")
    return saved ? JSON.parse(saved) : []
  })

  // SAVE TO LOCALSTORAGE
  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist))
  }, [wishlist])

  // ADD
  const addToWishlist = (product) => {
    const exists = wishlist.find(item => item._id === product._id)
    if (!exists) {
      setWishlist([...wishlist, product])
    }
  }

  // REMOVE
  const removeFromWishlist = (id) => {
    setWishlist(wishlist.filter(item => item._id !== id))
  }

  // TOGGLE
  const toggleWishlist = (product) => {
    const exists = wishlist.find(item => item._id === product._id)
    if (exists) {
      removeFromWishlist(product._id)
    } else {
      addToWishlist(product)
    }
  }

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        addToWishlist,
        removeFromWishlist,
        toggleWishlist
      }}
    >
      {children}
    </WishlistContext.Provider>
  )
}

export const useWishlist = () => useContext(WishlistContext)