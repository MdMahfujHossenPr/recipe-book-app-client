import React from "react";
import { motion } from "framer-motion";
import logo from "../../../src/assets/images/Banner2.jpg";

const Banner = () => {
  return (
    <section
      className="relative w-full min-h-[400px] md:min-h-[500px] lg:min-h-[600px] xl:min-h-[700px] flex flex-col justify-center items-center text-center overflow-hidden"
      style={{
        backgroundImage: `url(${logo})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/70 z-10" />
      <div className="relative z-20 flex flex-col items-center justify-center w-full h-full py-20">
        <motion.h1
          className="text-4xl md:text-6xl font-extrabold text-white drop-shadow-2xl mb-4 tracking-tight"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, type: "spring" }}
        >
          SavoryShelf
        </motion.h1>
        <motion.p
          className="text-lg md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8, type: "spring" }}
        >
          Discover, share, and enjoy the world’s best recipes. Your daily dose
          of deliciousness starts here!
        </motion.p>
        <motion.button
          className="mt-2 bg-gradient-to-r from-blue-400 to-blue-600 text-white font-semibold px-10 py-4 rounded-full shadow-xl hover:scale-105 hover:shadow-2xl transition-all duration-300 text-lg tracking-wide"
          whileHover={{ scale: 1.09 }}
        >
          LET’S COOK!
        </motion.button>
      </div>
    </section>
  );
};

export default Banner;
