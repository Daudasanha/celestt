import {
  Menu,
  X,
  ShoppingBag,
  Moon,
  Sun,
} from "lucide-react"

import { useState } from "react"

function Navbar({ darkMode, setDarkMode }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => {
    setMenuOpen(false)
  }

  return (
    <nav
      className={`w-full fixed top-0 left-0 z-50 border-b transition-all duration-300 ${
        darkMode
          ? "bg-black border-gray-800"
          : "bg-white/90 border-gray-100 backdrop-blur-md"
      }`}
    >

      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-5">

        <div className="flex items-center gap-3">

          <ShoppingBag size={28} />

          <h1 className="text-3xl font-bold tracking-wide">
            Celestt
          </h1>

        </div>

        <ul className="hidden md:flex gap-10 font-medium">

          <a href="#inicio">
            <li className="cursor-pointer hover:opacity-70 transition-all duration-300">
              Início
            </li>
          </a>

          <a href="#catalogo">
            <li className="cursor-pointer hover:opacity-70 transition-all duration-300">
              Catálogo
            </li>
          </a>

          <a href="#sobre">
            <li className="cursor-pointer hover:opacity-70 transition-all duration-300">
              Sobre
            </li>
          </a>

          <a href="#contato">
            <li className="cursor-pointer hover:opacity-70 transition-all duration-300">
              Contato
            </li>
          </a>

        </ul>

        <div className="hidden md:flex items-center gap-4">

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-3 rounded-full border border-gray-300 hover:scale-105 transition-all duration-300"
          >

            {darkMode ? <Sun size={20} /> : <Moon size={20} />}

          </button>

          <a
            href="https://wa.me/5548991860767"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button className="bg-black text-white px-6 py-3 rounded-full hover:bg-gray-800 transition-all duration-300">
              WhatsApp
            </button>
          </a>

        </div>

        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={30} /> : <Menu size={30} />}
        </button>

      </div>

      {menuOpen && (

        <div
          className={`md:hidden px-6 py-6 flex flex-col gap-6 text-lg border-t ${
            darkMode
              ? "bg-black border-gray-800"
              : "bg-white border-gray-100"
          }`}
        >

          <a href="#inicio" onClick={closeMenu}>
            Início
          </a>

          <a href="#catalogo" onClick={closeMenu}>
            Catálogo
          </a>

          <a href="#sobre" onClick={closeMenu}>
            Sobre
          </a>

          <a href="#contato" onClick={closeMenu}>
            Contato
          </a>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="flex items-center gap-3"
          >

            {darkMode ? <Sun size={20} /> : <Moon size={20} />}

            Alternar Tema

          </button>

        </div>

      )}

    </nav>
  )
}

export default Navbar