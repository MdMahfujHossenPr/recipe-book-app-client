import React, { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { LikeContext } from "../../context/LikeContext";
import {
  FaRegClock,
  FaUser,
  FaHeart,
  FaUtensils,
  FaListUl,
} from "react-icons/fa";

const RecipeDetails = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const { likeRecipe } = useContext(LikeContext);
  const [recipe, setRecipe] = useState(null);
  const [likeCount, setLikeCount] = useState(0);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [liking, setLiking] = useState(false);

  useEffect(() => {
    if (!id) return;
    const fetchRecipe = async () => {
      try {
        setLoading(true);
        const res = await fetch(
          `https://recipe-book-app-server-ecru.vercel.app/api/recipes/${id}`
        );
        const data = await res.json();
        setRecipe(data);
        setLikeCount(data.likes || data.likeCount || 0);
        setError("");
      } catch {
        setError("❌ Failed to load recipe.");
      } finally {
        setLoading(false);
      }
    };
    fetchRecipe();
  }, [id]);

  const handleLike = async () => {
    if (!user) return; // PrivateRoute will redirect if not logged in
    if (recipe?.userEmail === user.email) return; // Can't like own recipe
    if (liking) return;
    setLiking(true);
    setLikeCount((prev) => prev + 1);
    const success = await likeRecipe(id);
    if (!success) setLikeCount((prev) => prev - 1);
    setLiking(false);
  };

  if (loading)
    return (
      <div className="flex flex-col items-center justify-center min-h-[40vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mb-4"></div>
        <p className="text-center text-gray-600 font-medium text-lg">
          Loading recipe...
        </p>
      </div>
    );
  if (error)
    return (
      <div className="flex flex-col items-center justify-center min-h-[40vh]">
        <p className="text-center text-red-500 font-semibold text-lg mb-4">
          {error}
        </p>
      </div>
    );
  if (!recipe) return null;

  return (
    <div className="max-w-3xl mx-auto p-0 flex flex-col items-center bg-transparent mt-8 mb-8">
      <div className="w-full bg-white dark:bg-gray-900 rounded-3xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden">
        {/* Image banner */}
        {recipe.image && (
          <div className="w-full h-64 md:h-80 bg-gray-200 dark:bg-gray-800 flex items-center justify-center overflow-hidden">
            <img
              src={recipe.image}
              alt={recipe.title}
              className="object-cover w-full h-full transition-transform duration-300 hover:scale-105"
            />
          </div>
        )}
        <div className="p-8 md:p-10">
          <h1 className="text-center text-4xl font-extrabold text-blue-600 dark:text-blue-300 mb-6 flex items-center justify-center gap-3 tracking-tight">
            <FaUtensils className="inline-block mb-1" /> {recipe.title}
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full mb-8">
            <div className="space-y-6 text-gray-700 dark:text-gray-200 text-lg">
              <div className="flex items-center gap-3">
                <FaListUl className="text-blue-400" />
                <span className="font-semibold">Ingredients:</span>
              </div>
              <ul className="ml-8 list-disc">
                {recipe.ingredients?.split(/,|\n/).map((ing, i) => (
                  <li key={i}>{ing.trim()}</li>
                ))}
              </ul>
              <div className="flex items-center gap-3 mt-6">
                <FaRegClock className="text-blue-400" />
                <span className="font-semibold">Preparation Time:</span>
                <span className="ml-2">
                  {recipe.prepTime ? `${recipe.prepTime} minutes` : "N/A"}
                </span>
              </div>
              <div className="flex items-center gap-3 mt-4">
                <FaUser className="text-blue-400" />
                <span className="font-semibold">Author:</span>
                <span className="ml-2">{recipe.userEmail}</span>
              </div>
              <div className="flex items-center gap-3 mt-4">
                <span className="font-semibold">Categories:</span>
                <span className="ml-2">
                  {recipe.categories?.join(", ") || "N/A"}
                </span>
              </div>
            </div>
            <div className="space-y-6 text-gray-700 dark:text-gray-200 text-lg flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-semibold">🧑‍🍳 Instructions:</span>
                </div>
                <div className="ml-2 bg-gray-50 dark:bg-gray-800 rounded-lg p-4 shadow-inner min-h-[80px]">
                  {recipe.instructions}
                </div>
              </div>
              <div className="flex items-center gap-4 mt-8">
                <button
                  onClick={handleLike}
                  disabled={
                    liking || (user && recipe?.userEmail === user.email)
                  }
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-lg shadow-lg transition duration-200
                    ${
                      liking || (user && recipe?.userEmail === user.email)
                        ? "bg-gray-300 dark:bg-gray-700 text-gray-400 cursor-not-allowed"
                        : "bg-gradient-to-r from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 text-white cursor-pointer"
                    }
                  `}
                >
                  <FaHeart className={liking ? "animate-pulse" : ""} />
                  {liking ? "Liking..." : `Like (${likeCount})`}
                </button>
                <span className="text-pink-500 font-semibold text-lg flex items-center gap-1">
                  <FaHeart className="inline-block" /> {likeCount} interested
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetails;
