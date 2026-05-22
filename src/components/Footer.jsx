function Footer() {
  return (
    <footer
  id="contato"
  className="bg-black text-white py-16 px-6"
>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">

        <div>

          <h2 className="text-4xl font-bold mb-4">
            Celestt
          </h2>

          <p className="text-gray-400 max-w-md leading-7">
            Moda & Semijoias com elegância,
            autenticidade e sofisticação.
          </p>

        </div>

        <div className="flex gap-8 text-lg">

          <a
            href="https://instagram.com/by_celestt"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-300 transition-all duration-300"
          >
            Instagram
          </a>

          <a
            href="https://wa.me/5548991860767"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-300 transition-all duration-300"
          >
            WhatsApp
          </a>

        </div>

      </div>

      <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500">
        © 2026 Celestt — Todos os direitos reservados.
      </div>

    </footer>
  )
}

export default Footer