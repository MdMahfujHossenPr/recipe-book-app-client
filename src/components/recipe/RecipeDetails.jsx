import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const RecipeDetails = () => {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);

  useEffect(() => {
    fetch(`https://recipe-book-app-server-ecru.vercel.app/recipes/${id}`)
      .then((res) => res.json())
      .then((data) => setRecipe(data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!recipe) return <p>Loading...</p>;

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">{recipe.title}</h1>
      <p>
        <strong>Category:</strong> {recipe.category}
      </p>
      <p>
        <strong>Prep Time:</strong> {recipe.prepTime}
      </p>
      <p>
        <strong>Cook Time:</strong> {recipe.cookTime}
      </p>
      <p>
        <strong>Servings:</strong> {recipe.servings}
      </p>
      <h3 className="mt-4 font-semibold">Ingredients:</h3>
      <ul className="list-disc list-inside">
        {recipe.ingredients?.map((ing, idx) => (
          <li key={idx}>{ing}</li>
        ))}
      </ul>
      <h3 className="mt-4 font-semibold">Instructions:</h3>
      <p>{recipe.instructions}</p>
      <Link
        to="/recipes"
        className="inline-block mt-6 px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
      >
        Back to All Recipes
      </Link>
    </div>
  );
};

export default RecipeDetails;
