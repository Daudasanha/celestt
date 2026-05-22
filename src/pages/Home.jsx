import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import About from "../components/About"
import Products from "../components/Products"
import Footer from "../components/Footer"
import WhatsAppButton from "../components/WhatsAppButton"

function Home({ darkMode, setDarkMode }) {
  return (
    <>
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <Hero darkMode={darkMode} />

      <About darkMode={darkMode} />

      <Products darkMode={darkMode} />

      <Footer darkMode={darkMode} />

      <WhatsAppButton />
    </>
  )
}

export default Home