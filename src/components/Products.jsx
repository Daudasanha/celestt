import { motion } from "framer-motion"
import { useState } from "react"
import products from "../data/products"

function Products() {
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("Todos")

  const categories = [
    "Todos",
    "Colares",
    "Pulseiras",
    "Brincos",
    "Anéis",
  ]

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase())

    const matchesCategory =
      category === "Todos" || product.category === category

    return matchesSearch && matchesCategory
  })

  return (
    <section
  id="catalogo"
  className="py-32 px-6 bg-gray-100"
>

      <div className="text-center mb-16">

        <p className="uppercase tracking-[6px] text-gray-400 mb-5">
          Catálogo
        </p>

        <h2 className="text-5xl md:text-6xl font-bold text-black mb-10">
          Nossos Produtos
        </h2>

        <div className="max-w-3xl mx-auto flex flex-col md:flex-row gap-5">

          <input
            type="text"
            placeholder="Pesquisar produto..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 bg-white px-6 py-4 rounded-full outline-none border border-gray-200"
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="bg-white px-6 py-4 rounded-full outline-none border border-gray-200"
          >

            {categories.map((cat) => (
              <option key={cat}>
                {cat}
              </option>
            ))}

          </select>

        </div>

      </div>

      <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto">

        {filteredProducts.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="bg-white rounded-[30px] overflow-hidden hover:-translate-y-3 hover:shadow-2xl transition-all duration-300"
          >

            <div className="h-80 bg-gray-200 flex items-center justify-center text-gray-500 text-lg">
              Imagem do Produto
            </div>

            <div className="p-8">

              <span className="text-sm uppercase tracking-[3px] text-gray-400">
                {product.category}
              </span>

              <h3 className="text-2xl font-semibold text-black mt-3 mb-3">
                {product.name}
              </h3>

              <p className="text-gray-500 text-lg mb-8">
                {product.price}
              </p>

              <a
                href={`https://wa.me/5548991860767?text=Olá,%20tenho%20interesse%20no%20produto:%20${product.name}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className="w-full bg-black text-white py-4 rounded-full hover:bg-gray-800 hover:scale-105 transition-all duration-300">
                  Tenho Interesse
                </button>
              </a>

            </div>

          </motion.div>
        ))}

      </div>

    </section>
  )
}

export default Products