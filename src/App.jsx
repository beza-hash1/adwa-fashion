import { Routes, Route } from "react-router-dom"
import MainLayout from "./layouts/MainLayout"
import Checkout from "./pages/Checkout"

import Home from "./pages/Home"
import Shop from "./pages/Shop"
import Collections from "./pages/Collections"
import AiStylist from "./pages/AiStylist"
import Login from "./pages/Login"

function App() {
  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/collections" element={<Collections />} />
        <Route path="/ai-stylist" element={<AiStylist />} />
        <Route path="/login" element={<Login />} />
        <Route path="/checkout" element={<Checkout />} />
      </Routes>
    </MainLayout>
  )
}

export default App