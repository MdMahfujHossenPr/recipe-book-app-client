import React from "react";
import { motion } from "framer-motion";

// Dreamy animated cloud SVG layers
const CloudLayers = () => (
  <div className="absolute inset-0 w-full h-full z-0 pointer-events-none">
    {/* Back cloud (soft, large, slow) */}
    <motion.svg
      viewBox="0 0 400 220"
      className="absolute left-0 top-0 w-full h-full opacity-70"
      initial={{ x: -20 }}
      animate={{ x: [-20, 20, -20] }}
      transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
    >
      <ellipse cx="180" cy="140" rx="120" ry="60" fill="url(#cloudGradient1)" />
      <defs>
        <radialGradient id="cloudGradient1" cx="50%" cy="50%" r="70%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#dbeafe" stopOpacity="0.7" />
        </radialGradient>
      </defs>
    </motion.svg>
    {/* Middle cloud (medium, soft, moderate speed) */}
    <motion.svg
      viewBox="0 0 400 220"
      className="absolute left-0 top-0 w-full h-full opacity-80"
      initial={{ x: 20 }}
      animate={{ x: [20, -20, 20] }}
      transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
    >
      <ellipse cx="220" cy="100" rx="90" ry="55" fill="url(#cloudGradient2)" />
      <ellipse cx="300" cy="140" rx="60" ry="40" fill="url(#cloudGradient2)" />
      <defs>
        <radialGradient id="cloudGradient2" cx="50%" cy="50%" r="70%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#e0e7ff" stopOpacity="0.8" />
        </radialGradient>
      </defs>
    </motion.svg>
    {/* Front cloud (smaller, bright, faster) */}
    <motion.svg
      viewBox="0 0 400 220"
      className="absolute left-0 top-0 w-full h-full opacity-90"
      initial={{ x: 0 }}
      animate={{ x: [0, 10, -10, 0] }}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
    >
      <ellipse cx="120" cy="120" rx="80" ry="40" fill="url(#cloudGradient3)" />
      <defs>
        <radialGradient id="cloudGradient3" cx="50%" cy="50%" r="70%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.99" />
          <stop offset="100%" stopColor="#f0f9ff" stopOpacity="0.85" />
        </radialGradient>
      </defs>
    </motion.svg>
  </div>
);

// Animated sparkles/particles
const Sparkles = () => (
  <>
    {[...Array(8)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute rounded-full bg-white/80 shadow-lg"
        style={{
          width: `${6 + Math.random() * 8}px`,
          height: `${6 + Math.random() * 8}px`,
          left: `${10 + Math.random() * 80}%`,
          top: `${10 + Math.random() * 80}%`,
          filter: "blur(0.5px)",
        }}
        animate={{
          y: [0, -10 - Math.random() * 10, 0],
          opacity: [0.7, 1, 0.7],
        }}
        transition={{
          duration: 2.5 + Math.random() * 2,
          repeat: Infinity,
          delay: i * 0.3,
          ease: "easeInOut",
        }}
      />
    ))}
  </>
);

const RecipeCard = ({ recipe, onClick, children }) => {
  return (
    <motion.div
      className="relative flex flex-col items-center justify-between min-h-[320px] w-full max-w-xs mx-auto p-0 cursor-pointer group bg-gray-900 border border-blue-700 shadow-2xl rounded-3xl"
      initial={{ y: 30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      whileHover={{
        scale: 1.045,
        y: -12,
        boxShadow: "0 16px 48px 0 rgba(80,180,255,0.18)",
      }}
      transition={{ type: "spring", stiffness: 120, damping: 12 }}
      style={{
        filter: "drop-shadow(0 8px 32px rgba(80,180,255,0.13))",
        borderRadius: "1.5rem",
        background: "#181A20",
        border: "2px solid #2563eb",
        backdropFilter: "blur(18px)",
        boxShadow: "0 8px 32px 0 rgba(80,180,255,0.13)",
      }}
      onClick={onClick}
    >
      {/* Dreamy animated cloud layers */}
      <CloudLayers />
      {/* Sparkles/particles */}
      <Sparkles />
      {/* Card content */}
      <div className="relative z-10 flex flex-col items-center justify-center px-8 py-10 w-full">
        <motion.img
          src={recipe.image}
          alt={recipe.title}
          className="w-32 h-32 object-cover rounded-full border-4 border-blue-700 shadow-lg mb-4 bg-gray-800 group-hover:scale-110 transition-transform duration-400"
          style={{ boxShadow: "0 4px 24px 0 rgba(80,180,255,0.13)" }}
          initial={{ y: 0 }}
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        />
        <h2 className="text-2xl font-bold text-blue-300 mb-1 text-center drop-shadow-md">
          {recipe.title}
        </h2>
        <p className="text-sm text-blue-400 mb-2 text-center">
          {recipe.cuisine || "N/A"}
        </p>
        <div className="flex flex-wrap gap-2 justify-center mb-2">
          {recipe.categories?.map((cat) => (
            <motion.span
              key={cat}
              className="bg-gray-800 text-blue-400 border border-blue-700 rounded-full px-3 py-1 text-xs font-semibold shadow-sm"
              animate={{
                scale: [1, 1.08, 1],
                opacity: [0.9, 1, 0.9],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                delay: Math.random() * 1.5,
              }}
            >
              {cat}
            </motion.span>
          ))}
        </div>
        <p className="text-xs text-blue-500 mb-1">
          Prep: {recipe.prepTime || "-"} min
        </p>
        <p className="text-xs text-blue-500 mb-1">
          Likes: {recipe.likes || recipe.likeCount || 0}
        </p>
        {children}
      </div>
      {/* Animated floating shadow */}
      <motion.div
        className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-24 h-6 bg-blue-900 rounded-full blur-xl opacity-40 z-0"
        animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.6, 0.4] }}
        transition={{ duration: 2.5, repeat: Infinity }}
      />
      {/* Glowing border highlight */}
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-[1.5rem] border-2 border-blue-700"
        animate={{ opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 2.8, repeat: Infinity }}
        style={{
          boxShadow: "0 0 32px 8px #2563eb44",
        }}
      />
    </motion.div>
  );
};

export default RecipeCard;
