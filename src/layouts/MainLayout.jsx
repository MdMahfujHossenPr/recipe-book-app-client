import { Outlet } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { motion } from "framer-motion";

const MainLayout = () => {
  return (
    <div className="relative flex flex-col min-h-screen overflow-x-hidden bg-gradient-to-b from-blue-400 via-blue-200 to-white text-gray-900">
      {/* Animated Sky Background */}
      <motion.div
        className="fixed inset-0 -z-20 overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
      >
        {/* Sun */}
        <motion.img
          src="/assets/images/sun.png"
          alt="sun"
          className="absolute top-[-80px] left-10 w-36 h-36 rounded-full"
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 8, repeat: Infinity, repeatType: "mirror" }}
          draggable={false}
        />

        {/* Clouds */}
        <motion.img
          src="/assets/images/cloud.png"
          alt="cloud"
          className="absolute left-10 top-20 w-40 opacity-80"
          animate={{ x: [0, 90, 0] }}
          transition={{ duration: 30, repeat: Infinity, repeatType: "mirror" }}
          draggable={false}
        />
        <motion.img
          src="/assets/images/cloud.png"
          alt="cloud"
          className="absolute right-16 top-36 w-36 opacity-70"
          animate={{ x: [0, -60, 0] }}
          transition={{
            duration: 28,
            repeat: Infinity,
            repeatType: "mirror",
            delay: 4,
          }}
          draggable={false}
        />
        <motion.img
          src="/assets/images/cloud.png"
          alt="cloud"
          className="absolute left-1/2 top-48 w-44 opacity-60"
          animate={{ x: [0, 50, 0] }}
          transition={{
            duration: 32,
            repeat: Infinity,
            repeatType: "mirror",
            delay: 6,
          }}
          draggable={false}
        />

        {/* Birds */}
        <motion.img
          src="/assets/images/bird-left.png"
          alt="bird flying left"
          className="absolute top-24 left-4 w-24 z-30 rotate-[-15deg]"
          animate={{ x: [0, 55, 0], y: [0, 10, 0] }}
          transition={{ duration: 12, repeat: Infinity, repeatType: "mirror" }}
          draggable={false}
        />
        <motion.img
          src="/assets/images/bird-right.png"
          alt="bird flying right"
          className="absolute top-36 right-8 w-24 z-30 rotate-[15deg]"
          animate={{ x: [0, -50, 0], y: [0, 10, 0] }}
          transition={{ duration: 14, repeat: Infinity, repeatType: "mirror" }}
          draggable={false}
        />
      </motion.div>

      {/* Main Content */}
      <Navbar />
      <main className="flex-grow relative z-10">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
