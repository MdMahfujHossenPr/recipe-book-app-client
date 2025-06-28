import React, { useState, useContext } from "react";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import RecipeCard from "../../components/recipe/RecipeCard";

const AddRecipe = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    image: "",
    title: "",
    ingredients: "",
    instructions: "",
    cuisine: "Italian",
    prepTime: "",
    categories: {
      Breakfast: false,
      Lunch: false,
      Dinner: false,
      Dessert: false,
      Vegan: false,
      Pasta: false,
      Spicy: false,
      Seafood: false,
      "Fast Food": false,
      Rice: false,
    },
    likeCount: 0,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === "checkbox") {
      setFormData((prev) => ({
        ...prev,
        categories: {
          ...prev.categories,
          [name]: checked,
        },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const selectedCategories = Object.entries(formData.categories)
      .filter(([, value]) => value)
      .map(([cat]) => cat);

    const recipeData = {
      image: formData.image,
      title: formData.title,
      ingredients: formData.ingredients,
      instructions: formData.instructions,
      cuisine: formData.cuisine,
      prepTime: Number(formData.prepTime),
      categories: selectedCategories,
      likeCount: 0,
      userEmail: user?.email,
      userName: user?.displayName,
    };

    try {
      const response = await fetch(
        "https://recipe-book-app-server-ecru.vercel.app/api/recipes",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(recipeData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to add recipe");
      }

      Swal.fire({
        icon: "success",
        title: "Recipe added successfully!",
        timer: 1500,
        showConfirmButton: false,
      }).then(() => {
        navigate("/all-recipes");
      });

      // Reset form
      setFormData({
        image: "",
        title: "",
        ingredients: "",
        instructions: "",
        cuisine: "Italian",
        prepTime: "",
        categories: {
          Breakfast: false,
          Lunch: false,
          Dinner: false,
          Dessert: false,
          Vegan: false,
          Pasta: false,
          Spicy: false,
          Seafood: false,
          "Fast Food": false,
          Rice: false,
        },
        likeCount: 0,
      });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: error.message,
      });
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-2">
      <div className="w-full max-w-2xl bg-gray-900/90 rounded-2xl shadow-2xl p-6 md:p-10 flex flex-col items-center border border-blue-700 backdrop-blur-md">
        <h2 className="text-2xl md:text-3xl font-extrabold text-blue-400 mb-6 text-center drop-shadow-lg">
          Add a New Recipe
        </h2>
        <form onSubmit={handleSubmit} className="space-y-5 w-full">
          <div>
            <label className="block font-semibold mb-1 text-blue-300">
              Image URL
            </label>
            <input
              type="text"
              name="image"
              value={formData.image}
              onChange={handleChange}
              required
              className="w-full border border-blue-700 p-3 rounded-lg focus:ring-2 focus:ring-blue-400 bg-gray-800 text-blue-100 placeholder:text-blue-200 transition"
              placeholder="Paste image URL here"
            />
          </div>
          <div>
            <label className="block font-semibold mb-1 text-blue-300">
              Title
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full border border-blue-700 p-3 rounded-lg focus:ring-2 focus:ring-blue-400 bg-gray-800 text-blue-100 placeholder:text-blue-200 transition"
              placeholder="Recipe title"
            />
          </div>
          <div>
            <label className="block font-semibold mb-1 text-blue-300">
              Ingredients
            </label>
            <textarea
              name="ingredients"
              value={formData.ingredients}
              onChange={handleChange}
              required
              className="w-full border border-blue-700 p-3 rounded-lg focus:ring-2 focus:ring-blue-400 bg-gray-800 text-blue-100 placeholder:text-blue-200 transition min-h-[80px]"
              placeholder="List ingredients, separated by commas"
            ></textarea>
          </div>
          <div>
            <label className="block font-semibold mb-1 text-blue-300">
              Instructions
            </label>
            <textarea
              name="instructions"
              value={formData.instructions}
              onChange={handleChange}
              required
              className="w-full border border-blue-700 p-3 rounded-lg focus:ring-2 focus:ring-blue-400 bg-gray-800 text-blue-100 placeholder:text-blue-200 transition min-h-[80px]"
              placeholder="Step-by-step instructions"
            ></textarea>
          </div>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <label className="block font-semibold mb-1 text-blue-300">
                Cuisine Type
              </label>
              <select
                name="cuisine"
                value={formData.cuisine}
                onChange={handleChange}
                className="w-full border border-blue-700 p-3 rounded-lg focus:ring-2 focus:ring-blue-400 bg-gray-800 text-blue-100 transition"
              >
                <option>Italian</option>
                <option>Mexican</option>
                <option>Indian</option>
                <option>Chinese</option>
                <option>Japanese</option>
                <option>American</option>
                <option>Others</option>
              </select>
            </div>
            <div className="flex-1">
              <label className="block font-semibold mb-1 text-blue-300">
                Preparation Time (minutes)
              </label>
              <input
                type="number"
                name="prepTime"
                value={formData.prepTime}
                onChange={handleChange}
                min="1"
                required
                className="w-full border border-blue-700 p-3 rounded-lg focus:ring-2 focus:ring-blue-400 bg-gray-800 text-blue-100 placeholder:text-blue-200 transition"
                placeholder="e.g. 30"
              />
            </div>
          </div>
          <div>
            <label className="block font-semibold mb-1 text-blue-300">
              Categories
            </label>
            <div className="flex flex-wrap gap-3 mt-1">
              {Object.keys(formData.categories).map((cat) => (
                <label
                  key={cat}
                  className="inline-flex items-center space-x-2 bg-gray-800 px-3 py-1 rounded-lg border border-blue-700"
                >
                  <input
                    type="checkbox"
                    name={cat}
                    checked={formData.categories[cat]}
                    onChange={handleChange}
                    className="accent-blue-400"
                  />
                  <span className="text-blue-200 text-sm">{cat}</span>
                </label>
              ))}
            </div>
          </div>
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-700 to-blue-900 text-white font-bold py-3 rounded-lg shadow-lg hover:from-blue-800 hover:to-blue-950 transition text-lg tracking-wide mt-2 border border-blue-700"
          >
            Add Recipe
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddRecipe;
