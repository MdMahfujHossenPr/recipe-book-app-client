import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { FaThumbsUp } from "react-icons/fa";
import { LikeContext } from "../../context/LikeContext"; // ঠিক path দাও
import { AuthContext } from "../../context/AuthContext"; // ঠিক path দাও
import RecipeCard from "../../components/recipe/RecipeCard";

const AllRecipes = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [likingId, setLikingId] = useState(null);
  const [selectedCuisine, setSelectedCuisine] = useState("");
  const navigate = useNavigate();

  const { likeRecipe, isLiked } = useContext(LikeContext);

  const fetchRecipes = async () => {
    setLoading(true);
    setError(null);
    try {
      let url = "http://localhost:5000/api/recipes";
      if (selectedCuisine) {
        url += `?cuisine=${encodeURIComponent(selectedCuisine)}`;
      }
      const res = await axios.get(url);
      setRecipes(res.data);
    } catch (err) {
      console.error("রেসিপি লোড করতে সমস্যা:", err);
      setError(
        "রেসিপি লোড করা সম্ভব হলো না। অনুগ্রহ করে পরে আবার চেষ্টা করুন।"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecipes();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCuisine]);

  const handleLike = async (recipeId) => {
    if (isLiked(recipeId)) {
      window.dispatchEvent(
        new CustomEvent("show-toast", {
          detail: {
            type: "info",
            message: "আপনি ইতোমধ্যে এই রেসিপিটি লাইক করেছেন!",
          },
        })
      );
      return;
    }

    setLikingId(recipeId);
    const success = await likeRecipe(recipeId);
    if (success) {
      setRecipes((prev) =>
        prev.map((r) =>
          r._id === recipeId ? { ...r, likes: (r.likes || 0) + 1 } : r
        )
      );
      window.dispatchEvent(
        new CustomEvent("show-toast", {
          detail: { type: "success", message: "লাইক সফল হয়েছে!" },
        })
      );
    } else {
      window.dispatchEvent(
        new CustomEvent("show-toast", {
          detail: {
            type: "error",
            message: "❌ লাইক করা যায়নি, আবার চেষ্টা করুন।",
          },
        })
      );
    }
    setLikingId(null);
  };

  if (loading) {
    return (
      <p className="text-center mt-10 text-lg font-semibold text-gray-600">
        রেসিপি লোড হচ্ছে...
      </p>
    );
  }

  if (error) {
    return (
      <div className="text-center mt-10">
        <p className="text-lg font-semibold text-red-500 mb-4">{error}</p>
        <button
          onClick={fetchRecipes}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md transition"
        >
          আবার চেষ্টা করুন
        </button>
      </div>
    );
  }

  if (recipes.length === 0) {
    return (
      <p className="text-center mt-10 text-lg font-medium text-yellow-600">
        কোনো রেসিপি পাওয়া যায়নি।
      </p>
    );
  }

  return (
    <main className="p-6 max-w-screen-xl mx-auto">
      <h1 className="text-3xl font-bold mb-8 text-center text-gray-800">
        🍲 সকল রেসিপি
      </h1>
      <div className="mb-6 flex flex-col sm:flex-row items-center gap-4 justify-between">
        <div>
          <label htmlFor="cuisine" className="font-medium mr-2">
            Filter by Cuisine:
          </label>
          <select
            id="cuisine"
            value={selectedCuisine}
            onChange={(e) => setSelectedCuisine(e.target.value)}
            className="border rounded px-3 py-2"
          >
            <option value="">All</option>
            <option value="Italian">Italian</option>
            <option value="Mexican">Mexican</option>
            <option value="Indian">Indian</option>
            <option value="Chinese">Chinese</option>
            <option value="Others">Others</option>
          </select>
        </div>
      </div>
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {recipes.map((recipe) => (
          <RecipeCard
            key={recipe._id}
            recipe={recipe}
            onClick={() => navigate(`/recipes/${recipe._id}`)}
          >
            <div className="flex items-center justify-between gap-2 mt-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(`/recipes/${recipe._id}`);
                }}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md text-sm w-full transition duration-200"
              >
                বিস্তারিত দেখুন
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleLike(recipe._id);
                }}
                disabled={likingId === recipe._id}
                title={
                  isLiked(recipe._id) ? "Already liked" : "Like this recipe"
                }
                className={`flex items-center gap-1 px-3 py-2 rounded-md transition text-sm ${
                  likingId === recipe._id
                    ? "opacity-50 pointer-events-none"
                    : isLiked(recipe._id)
                    ? "bg-green-100 text-green-700"
                    : "bg-gray-200 hover:bg-gray-300 text-gray-700"
                }`}
              >
                <FaThumbsUp
                  className={
                    isLiked(recipe._id) ? "text-green-600" : "text-blue-500"
                  }
                />
                {(typeof recipe.likes !== "undefined"
                  ? recipe.likes
                  : recipe.likeCount) || 0}
              </button>
            </div>
          </RecipeCard>
        ))}
      </section>
    </main>
  );
};

export default AllRecipes;
