import { useEffect, useState } from "react"

import Home from "./pages/Home"
import LoadingScreen from "./components/LoadingScreen"

function App() {
  const [darkMode, setDarkMode] = useState(false)

  const [loading, setLoading] = useState(true)

  useEffect(() => {
    document.body.className = darkMode ? "dark" : "light"
  }, [darkMode])

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 2500)

    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return <LoadingScreen />
  }

  return (
    <Home
      darkMode={darkMode}
      setDarkMode={setDarkMode}
    />
  )
}

export default App