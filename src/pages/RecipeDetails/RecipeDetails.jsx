import React, { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { LikeContext } from "../../context/LikeContext";
import Banner from "../../components/layout/Banner";
import RecipeCard from "../../components/recipe/RecipeCard";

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
        const res = await fetch(`http://localhost:5000/api/recipes/${id}`);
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
      <p className="text-center text-gray-600 mt-10 font-medium">
        Loading recipe...
      </p>
    );
  if (error)
    return (
      <p className="text-center text-red-500 mt-10 font-semibold">{error}</p>
    );
  if (!recipe) return null;

  return (
    <div className="max-w-3xl mx-auto p-6 flex flex-col items-center">
      <Banner />
      <RecipeCard recipe={recipe}>
        <h1 className="text-center text-xl font-semibold text-gray-700 mb-4">
          ❤️ {likeCount} people interested in this recipe
        </h1>
        <div className="space-y-3 text-gray-700 text-base w-full">
          <p>
            <strong>🥬 Ingredients:</strong> {recipe.ingredients}
          </p>
          <p>
            <strong>🧑‍🍳 Instructions:</strong> {recipe.instructions}
          </p>
          <p>
            <strong>📂 Categories:</strong>{" "}
            {recipe.categories?.join(", ") || "N/A"}
          </p>
          <p>
            <strong>⏲️ Preparation Time:</strong>{" "}
            {recipe.prepTime ? `${recipe.prepTime} minutes` : "N/A"}
          </p>
          <p>
            <strong>👨‍🍳 Author Email:</strong> {recipe.userEmail}
          </p>
        </div>
        <div className="mt-6">
          <button
            onClick={handleLike}
            disabled={liking || (user && recipe?.userEmail === user.email)}
            className={`px-4 py-2 rounded text-white font-medium transition ${
              liking
                ? "bg-gray-400 cursor-not-allowed"
                : user && recipe?.userEmail === user.email
                ? "bg-gray-300 cursor-not-allowed"
                : "bg-blue-500 hover:bg-blue-600 cursor-pointer"
            }`}
          >
            {liking ? "Liking..." : `❤️ Like (${likeCount})`}
          </button>
        </div>
      </RecipeCard>
    </div>
  );
};

export default RecipeDetails;
