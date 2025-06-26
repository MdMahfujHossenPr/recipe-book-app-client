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
      const res = await fetch("http://localhost:5000/api/recipes/top-liked");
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
      // Rollback UI if failed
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
              Loading trending recipes...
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

      {/* Unique Section: Ingredient Explorer */}
      <section className="py-16 px-4 max-w-5xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-blue-400 mb-10 text-center">
          Ingredient Explorer
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { icon: "🍅", name: "Tomato", desc: "Rich in vitamin C and lycopene." },
            { icon: "🥕", name: "Carrot", desc: "Great for eyesight and skin." },
            { icon: "🧄", name: "Garlic", desc: "Boosts immunity and flavor." },
            { icon: "🍋", name: "Lemon", desc: "Adds zest and vitamin C." },
            { icon: "🥦", name: "Broccoli", desc: "Packed with fiber and nutrients." },
            { icon: "🌶️", name: "Chili", desc: "Spices up any dish." },
            { icon: "🧀", name: "Cheese", desc: "Creamy, tangy, and delicious." },
            { icon: "🍚", name: "Rice", desc: "Staple food for billions." },
          ].map((item, i) => (
            <div key={item.name}>
              <motion.div
                className="bg-gray-900 border border-blue-700 rounded-2xl shadow-xl p-6 flex flex-col items-center hover:scale-105 transition-transform cursor-pointer"
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.1 * i }}
                viewport={{ once: true }}
                whileHover={{ rotate: [0, 8, -8, 0] }}
              >
                <span className="text-5xl mb-3">{item.icon}</span>
                <h3 className="text-lg font-semibold text-blue-300 mb-1">
                  {item.name}
                </h3>
                <p className="text-blue-200 text-center text-sm">
                  {item.desc}
                </p>
              </motion.div>
            </div>
          ))}
        </div>
      </section>

      {/* Unique Section: Recipe Mood Board */}
      <section className="py-16 px-4 max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-blue-400 mb-10 text-center">
          Recipe Mood Board
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            {
              img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80",
              label: "Family Dinner",
            },
            {
              img: "https://images.unsplash.com/photo-1464306076886-debca5e8a6b0?auto=format&fit=crop&w=400&q=80",
              label: "Street Food",
            },
            {
              img: "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=400&q=80",
              label: "Healthy Start",
            },
            {
              img: "https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=400&q=80",
              label: "Sweet Moments",
            },
            {
              img: "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=400&q=80",
              label: "Brunch Vibes",
            },
            {
              img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80",
              label: "Classic Comfort",
            },
            {
              img: "https://images.unsplash.com/photo-1464306076886-debca5e8a6b0?auto=format&fit=crop&w=400&q=80",
              label: "Spicy Adventure",
            },
            {
              img: "https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=400&q=80",
              label: "Dessert Dreams",
            },
          ].map((item, i) => (
            <div key={item.label + i}>
              <motion.div
                className="relative group rounded-2xl overflow-hidden shadow-xl border-2 border-blue-700 bg-gray-900"
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.1 * i }}
                viewport={{ once: true }}
              >
                <img
                  src={item.img}
                  alt={item.label}
                  className="w-full h-40 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-3">
                  <span className="text-blue-200 font-semibold text-lg drop-shadow-lg">
                    {item.label}
                  </span>
                </div>
              </motion.div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
