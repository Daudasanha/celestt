import { motion } from "framer-motion"

function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1 }}
      className="fixed inset-0 bg-black flex flex-col items-center justify-center z-[9999]"
    >

      <motion.h1
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1 }}
        className="text-white text-6xl font-bold tracking-[10px]"
      >
        CELESTT
      </motion.h1>

      <motion.div
        initial={{ width: 0 }}
        animate={{ width: 220 }}
        transition={{ duration: 1.5 }}
        className="h-[3px] bg-white mt-8 rounded-full"
      />

    </motion.div>
  )
}

export default LoadingScreen