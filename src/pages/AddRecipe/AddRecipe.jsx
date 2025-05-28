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
      const response = await fetch("http://localhost:5000/api/recipes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(recipeData),
      });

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
    <div className="max-w-xl mx-auto p-4 flex flex-col items-center">
      <RecipeCard
        recipe={{
          title: "Add a New Recipe",
          image: "",
          cuisine: "",
          categories: [],
        }}
      >
        <h2 className="text-2xl font-bold mb-4">Add a New Recipe</h2>
        <form onSubmit={handleSubmit} className="space-y-4 w-full">
          <div>
            <label>Image URL:</label>
            <input
              type="text"
              name="image"
              value={formData.image}
              onChange={handleChange}
              required
              className="w-full border p-2 rounded"
            />
          </div>
          <div>
            <label>Title:</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="w-full border p-2 rounded"
            />
          </div>
          <div>
            <label>Ingredients:</label>
            <textarea
              name="ingredients"
              value={formData.ingredients}
              onChange={handleChange}
              required
              className="w-full border p-2 rounded"
            ></textarea>
          </div>
          <div>
            <label>Instructions:</label>
            <textarea
              name="instructions"
              value={formData.instructions}
              onChange={handleChange}
              required
              className="w-full border p-2 rounded"
            ></textarea>
          </div>
          <div>
            <label>Cuisine Type:</label>
            <select
              name="cuisine"
              value={formData.cuisine}
              onChange={handleChange}
              className="w-full border p-2 rounded"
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
          <div>
            <label>Preparation Time (minutes):</label>
            <input
              type="number"
              name="prepTime"
              value={formData.prepTime}
              onChange={handleChange}
              min="1"
              required
              className="w-full border p-2 rounded"
            />
          </div>
          <div>
            <label>Categories:</label>
            <div className="flex flex-wrap gap-3 mt-1">
              {Object.keys(formData.categories).map((cat) => (
                <label key={cat} className="inline-flex items-center space-x-1">
                  <input
                    type="checkbox"
                    name={cat}
                    checked={formData.categories[cat]}
                    onChange={handleChange}
                  />
                  <span>{cat}</span>
                </label>
              ))}
            </div>
          </div>
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Add Recipe
          </button>
        </form>
      </RecipeCard>
    </div>
  );
};

export default AddRecipe;
