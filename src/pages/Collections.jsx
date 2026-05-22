import { products } from "../data/products"

export default function Collections() {

  const categories = ["Traditional", "Modern", "Accessories"]

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">

      <h1 className="text-3xl font-bold mb-8">
        Collections
      </h1>

      {categories.map((cat) => {

        const filtered = products.filter(
          (p) => p.category === cat
        )

        return (
          <div key={cat} className="mb-10">

            <h2 className="text-xl font-semibold mb-4">
              {cat}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

              {filtered.map((product) => (
                <div
                  key={product.id}
                  className="border rounded-xl p-4"
                >

                  <img
                    src={product.image}
                    className="h-52 w-full objectA-cover rounded"
                  />

                  <h3 className="font-bold mt-2">
                    {product.name}
                  </h3>

                  <p className="text-gray-600">
                    {product.price.toLocaleString()} ETB
                  </p>

                </div>
              ))}

            </div>
          </div>
        )
      })}

    </div>
  )
}