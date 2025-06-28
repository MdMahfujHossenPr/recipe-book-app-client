import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaThumbsUp } from "react-icons/fa";
import { motion } from "framer-motion";
import Banner from "../../components/layout/Banner";
import { LikeContext } from "../../context/LikeContext";
import RecipeCard from "../../components/recipe/RecipeCard";

const Home = () => {
  const [topRecipes, setTopRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [likeInProgress, setLikeInProgress] = useState({});
  const navigate = useNavigate();
  const { likeRecipe, isLiked } = useContext(LikeContext);

  useEffect(() => {
    fetchTopRecipes();
  }, []);

  async function fetchTopRecipes() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        "https://recipe-book-app-server-ecru.vercel.app/api/recipes/top-liked"
      );
      if (!res.ok) throw new Error("ফেচ করতে সমস্যা হয়েছে");
      const data = await res.json();
      setTopRecipes(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleLike(recipeId) {
    if (likeInProgress[recipeId]) return;
    setLikeInProgress((prev) => ({ ...prev, [recipeId]: true }));

    // Optimistic UI update
    setTopRecipes((prev) =>
      prev.map((r) => {
        if (r._id === recipeId) {
          const currentLikes =
            typeof r.likes !== "undefined"
              ? r.likes
              : typeof r.likeCount !== "undefined"
              ? r.likeCount
              : 0;
          return {
            ...r,
            isLiked: true,
            likes: currentLikes + 1,
          };
        }
        return r;
      })
    );

    const success = await likeRecipe(recipeId);
    if (!success) {
      // If like failed, revert optimistic update
      setTopRecipes((prev) =>
        prev.map((r) =>
          r._id === recipeId && r.likes > 0 ? { ...r, likes: r.likes - 1 } : r
        )
      );
    }
    setLikeInProgress((prev) => ({ ...prev, [recipeId]: false }));
  }

  return (
    <div className="bg-black min-h-screen">
      {/* Banner Section */}
      <Banner />

      {/* Top Recipes Section */}
      <section className="px-4 py-16">
        <motion.div
          className="flex justify-between items-center mb-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-3xl font-semibold text-gray-800">
            🔥 Trending Recipes
          </h2>
          <button
            onClick={() => navigate("/all-recipes")}
            className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded-lg transition duration-300 shadow-md"
          >
            View All
          </button>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 min-h-[150px]">
          {loading && (
            <p className="text-center col-span-full text-gray-500">
              <span className="loading loading-bars loading-md"></span>
            </p>
          )}

          {error && (
            <p className="text-center col-span-full text-red-500">
              Error: {error}
            </p>
          )}

          {!loading && !error && topRecipes.length === 0 && (
            <p className="text-center col-span-full text-yellow-600 font-medium">
              No trending recipes found.
            </p>
          )}

          {!loading &&
            !error &&
            topRecipes.map((recipe) => (
              <RecipeCard
                key={recipe._id}
                recipe={recipe}
                onClick={() => navigate(`/recipes/${recipe._id}`)}
              >
                <div className="flex items-center gap-2 mt-2">
                  <FaThumbsUp
                    className={`cursor-pointer ${
                      isLiked(recipe._id) ? "text-blue-600" : "text-gray-400"
                    } ${
                      likeInProgress[recipe._id]
                        ? "opacity-50 pointer-events-none"
                        : ""
                    }`}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleLike(recipe._id);
                    }}
                    title={isLiked(recipe._id) ? "Liked" : "Like"}
                  />
                  <span className="text-blue-700 text-sm font-semibold">
                    {(typeof recipe.likes !== "undefined"
                      ? recipe.likes
                      : recipe.likeCount) || 0}{" "}
                    Likes
                  </span>
                </div>
              </RecipeCard>
            ))}
        </div>
      </section>

      {/* Step-by-Step Cooking Section */}
      <section className="px-4 py-16 bg-gradient-to-r from-cyan-50 to-blue-100 dark:from-gray-900 dark:to-gray-800 rounded-2xl shadow-xl my-10">
        <motion.h2
          className="text-2xl md:text-3xl font-bold text-center text-blue-700 dark:text-blue-300 mb-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          🍳 Step-by-Step Cooking Journey
        </motion.h2>
        <div className="flex flex-wrap justify-center gap-8">
          {[
            "Gather Ingredients",
            "Prepare Ingredients",
            "Start Cooking",
            "Simmer & Stir",
            "Taste & Adjust",
            "Serve & Enjoy!",
          ].map((step, idx) => (
            <motion.div
              key={step}
              className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-6 w-64 flex flex-col items-center border border-blue-100 dark:border-gray-700"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + idx * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <span className="text-4xl mb-3">
                {["🛒", "🔪", "🔥", "🥄", "👅", "🍽️"][idx]}
              </span>
              <span className="font-semibold text-lg text-blue-700 dark:text-blue-200 mb-2">
                Step {idx + 1}
              </span>
              <span className="text-gray-700 dark:text-gray-200 text-center">
                {step}
              </span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Just Arrived Section */}
      <section className="px-4 py-16 bg-gradient-to-r from-pink-50 to-purple-100 dark:from-gray-900 dark:to-gray-800 rounded-2xl shadow-xl my-10">
        <motion.h2
          className="text-2xl md:text-3xl font-bold text-center text-purple-700 dark:text-purple-300 mb-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          🆕 Just Arrived Recipes
        </motion.h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 min-h-[150px]">
          {/* Example static cards, replace with real data if available */}
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-6 flex flex-col items-center border border-purple-100 dark:border-gray-700"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <span className="text-4xl mb-3">🍰</span>
              <span className="font-semibold text-lg text-purple-700 dark:text-purple-200 mb-2">
                New Recipe {i}
              </span>
              <span className="text-gray-700 dark:text-gray-200 text-center">
                Delicious and easy to make!
              </span>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
