import React, { createContext, useState, useEffect, useContext } from "react";
import { AuthContext } from "./AuthContext";

export const LikeContext = createContext();

export const LikeProvider = ({ children }) => {
  const { user } = useContext(AuthContext);
  const [likedRecipes, setLikedRecipes] = useState([]);

  useEffect(() => {
    // Remove liked recipes fetch since you don't have this endpoint
    setLikedRecipes([]);
  }, [user]);

  const likeRecipe = async (recipeId) => {
    try {
      const res = await fetch(
        `https://recipe-book-app-server-ecru.vercel.app/api/recipes/${recipeId}/like`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          // Send userEmail: "anonymous" to satisfy backend requirement
          body: JSON.stringify({ userEmail: "anonymous" }),
        }
      );
      if (res.ok) {
        setLikedRecipes((prev) =>
          prev.includes(recipeId) ? prev : [...prev, recipeId]
        );
        return true;
      }
      return false;
    } catch (error) {
      console.error("Like request failed", error);
      return false;
    }
  };

  const isLiked = (recipeId) => likedRecipes.includes(recipeId);

  return (
    <LikeContext.Provider value={{ likedRecipes, likeRecipe, isLiked }}>
      {children}
    </LikeContext.Provider>
  );
};
