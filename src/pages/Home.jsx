import { useEffect, useState } from "react"
import backgroundImg from "../assets/backgroundA.png"

export default function Home() {
  const [featured, setFeatured] = useState([])

  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then(res => res.json())
      .then(data => {
        setFeatured(data.slice(0, 3)) // show only 3
      })
      .catch(err => console.log(err))
  }, [])

  return (
    <div>

      {/* HERO */}
      <main className="relative flex items-center justify-center min-h-screen overflow-hidden">

        <img
          src={backgroundImg}
          className="absolute w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/40" />

        <div className="relative z-10 text-white text-center max-w-2xl px-6">

          <h1 className="text-5xl font-bold">ADWA Fashion</h1>

          <p className="mt-4 text-lg text-gray-200">
            Modern Ethiopian fashion for the new generation
          </p>

        </div>
      </main>

    

    </div>
  )
}