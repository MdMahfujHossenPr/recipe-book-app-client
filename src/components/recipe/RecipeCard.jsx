import React from "react";
import { motion } from "framer-motion";
import cloudImg from "../../assets/images/cloud.png";

const RecipeCard = ({ recipe, onClick, children }) => {
  return (
    <motion.div
      className="relative flex flex-col items-center justify-between min-h-[320px] w-full max-w-xs mx-auto p-0 cursor-pointer group"
      initial={{ y: 30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      whileHover={{
        scale: 1.04,
        y: -10,
        boxShadow: "0 12px 40px 0 rgba(0,0,0,0.18)",
      }}
      transition={{ type: "spring", stiffness: 120, damping: 12 }}
      style={{ filter: "drop-shadow(0 8px 32px rgba(0,0,0,0.10))" }}
      onClick={onClick}
    >
      {/* Cloud SVG background */}
      <svg
        viewBox="0 0 400 220"
        className="absolute inset-0 w-full h-full z-0"
        style={{ pointerEvents: "none" }}
      >
        <defs>
          <radialGradient id="cloudGradient" cx="50%" cy="50%" r="70%">
            <stop offset="0%" stopColor="#fff" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#e0e7ff" stopOpacity="0.85" />
          </radialGradient>
        </defs>
        <ellipse
          cx="120"
          cy="120"
          rx="100"
          ry="60"
          fill="url(#cloudGradient)"
        />
        <ellipse cx="220" cy="100" rx="90" ry="55" fill="url(#cloudGradient)" />
        <ellipse cx="300" cy="140" rx="60" ry="40" fill="url(#cloudGradient)" />
        <ellipse cx="180" cy="170" rx="80" ry="40" fill="url(#cloudGradient)" />
      </svg>
      {/* Card content */}
      <div className="relative z-10 flex flex-col items-center justify-center px-8 py-10 w-full">
        <img
          src={recipe.image || cloudImg}
          alt={recipe.title}
          className="w-32 h-32 object-cover rounded-full border-4 border-white shadow-lg mb-4 bg-white/80 group-hover:scale-105 transition-transform duration-300"
          style={{ boxShadow: "0 4px 24px 0 rgba(0,0,0,0.10)" }}
        />
        <h2 className="text-2xl font-bold text-blue-900 mb-1 text-center drop-shadow-md">
          {recipe.title}
        </h2>
        <p className="text-sm text-blue-700 mb-2 text-center">
          {recipe.cuisine || "N/A"}
        </p>
        <div className="flex flex-wrap gap-2 justify-center mb-2">
          {recipe.categories?.map((cat) => (
            <span
              key={cat}
              className="bg-blue-100 text-blue-600 rounded-full px-3 py-1 text-xs font-semibold shadow-sm animate-pulse"
            >
              {cat}
            </span>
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
      {/* Animated floating effect */}
      <motion.div
        className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-24 h-6 bg-blue-200 rounded-full blur-xl opacity-40 z-0"
        animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.6, 0.4] }}
        transition={{ duration: 2.5, repeat: Infinity }}
      />
    </motion.div>
  );
};

export default RecipeCard;
