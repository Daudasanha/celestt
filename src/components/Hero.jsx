import { motion } from "framer-motion"

function Hero() {
  return (
    <section
  id="inicio"
  className="relative min-h-screen bg-gradient-to-b from-white to-gray-100 flex flex-col items-center justify-center text-center px-6 pt-32 overflow-hidden"
>

      <div className="absolute w-72 h-72 bg-gray-200 rounded-full blur-3xl opacity-30 top-20 left-10"></div>

      <div className="absolute w-96 h-96 bg-gray-300 rounded-full blur-3xl opacity-20 bottom-10 right-10"></div>

      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="uppercase tracking-[8px] text-gray-400 mb-6 z-10"
      >
        Moda & Semijoias
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-6xl md:text-8xl font-bold text-black leading-tight max-w-5xl mb-8 z-10"
      >
        Elegância em
        cada detalhe.
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
        className="text-gray-600 text-lg md:text-xl max-w-2xl leading-8 mb-10 z-10"
      >
        Peças que valorizam sua autenticidade,
        estilo e presença com sofisticação.
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        className="flex flex-col md:flex-row gap-5 z-10"
      >

        <button className="bg-black text-white px-10 py-4 rounded-full hover:bg-gray-800 hover:scale-105 transition-all duration-300">
          Ver Catálogo
        </button>

        <a
          href="https://instagram.com/by_celestt"
          target="_blank"
          rel="noopener noreferrer"
        >
          <button className="border border-black text-black px-10 py-4 rounded-full hover:bg-black hover:text-white hover:scale-105 transition-all duration-300">
            Instagram
          </button>
        </a>

      </motion.div>

    </section>
  )
}

export default Hero