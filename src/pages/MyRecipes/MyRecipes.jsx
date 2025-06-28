import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { AuthContext } from "../../context/AuthContext";
import { FaTrash, FaEdit } from "react-icons/fa";
import RecipeCard from "../../components/recipe/RecipeCard";

const MyRecipes = () => {
  const { user } = useContext(AuthContext);
  const [recipes, setRecipes] = useState([]);
  const [editingRecipe, setEditingRecipe] = useState(null);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.email) {
      axios
        .get(
          `https://recipe-book-app-server-ecru.vercel.app/api/recipes?email=${user.email}`
        )
        .then((res) => {
          // Filter recipes to only those added by this User (userEmail === user.email)
          const userRecipes = res.data.filter(
            (r) => r.userEmail === user.email
          );
          setRecipes(userRecipes);
          setLoading(false);
        })
        .catch((err) => {
          console.error("Error fetching user recipes:", err);
          setLoading(false);
        });
    }
  }, [user]);

  const handleDelete = async (id) => {
    console.log("Attempting to delete recipe with id:", id);
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this recipe?"
    );
    if (!confirmDelete) return;

    try {
      const res = await axios.delete(
        `https://recipe-book-app-server-ecru.vercel.app/api/recipes/${id}?userEmail=${encodeURIComponent(
          user.email
        )}`
      );
      console.log("Delete response:", res);
      if (res.status === 200 || res.status === 204) {
        setRecipes((prev) => prev.filter((r) => r._id !== id));
      } else if (res.data && res.data.message) {
        alert("Failed to delete recipe: " + res.data.message);
      } else {
        alert("Failed to delete recipe. Please try again.");
      }
    } catch (err) {
      alert(
        "Error deleting recipe: " +
          (err?.response?.data?.message || err.message)
      );
      console.error("Delete error:", err);
    }
  };

  const handleEditClick = (recipe) => {
    setEditingRecipe(recipe);
    setFormData(recipe);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const { _id, ...updatedData } = formData;
      const res = await axios.put(
        `https://recipe-book-app-server-ecru.vercel.app/api/recipes/${_id}`,
        updatedData
      );
      let updatedRecipe =
        res.data && res.data.updatedRecipe
          ? res.data.updatedRecipe
          : { ...formData };
      setRecipes((prev) =>
        prev.map((r) => (r._id === _id ? updatedRecipe : r))
      );
      setEditingRecipe(null);
    } catch (err) {
      alert(
        "Error updating recipe: " +
          (err?.response?.data?.message || err.message)
      );
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  if (loading)
    return (
      <p className="text-center mt-10 text-lg font-semibold"><span className="loading loading-bars loading-md"></span></p>
    );

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">My Recipes</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {recipes.map((recipe) => (
          <RecipeCard
            key={recipe._id}
            recipe={recipe}
            onClick={() => setEditingRecipe(recipe)}
          >
            <div className="flex justify-end gap-2 mt-4">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleEditClick(recipe);
                }}
                className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded flex items-center gap-1 text-sm"
              >
                <FaEdit /> Update
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleDelete(recipe._id);
                }}
                className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded flex items-center gap-1 text-sm"
              >
                <FaTrash /> Delete
              </button>
            </div>
          </RecipeCard>
        ))}
      </div>

      {/* Update Modal */}
      {editingRecipe && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white rounded p-6 w-full max-w-xl shadow-lg relative">
            <h2 className="text-2xl font-bold mb-4">Update Recipe</h2>
            <form onSubmit={handleUpdate} className="space-y-4">
              <input
                type="text"
                name="title"
                value={formData.title || ""}
                onChange={handleChange}
                className="input input-bordered w-full"
                placeholder="Title"
                required
              />
              <input
                type="text"
                name="image"
                value={formData.image || ""}
                onChange={handleChange}
                className="input input-bordered w-full"
                placeholder="Image URL"
              />
              <textarea
                name="ingredients"
                value={formData.ingredients || ""}
                onChange={handleChange}
                className="textarea textarea-bordered w-full"
                placeholder="Ingredients"
                required
              />
              <textarea
                name="instructions"
                value={formData.instructions || ""}
                onChange={handleChange}
                className="textarea textarea-bordered w-full"
                placeholder="Instructions"
                required
              />
              <input
                type="text"
                name="cuisine"
                value={formData.cuisine || ""}
                onChange={handleChange}
                className="input input-bordered w-full"
                placeholder="Cuisine"
              />
              <input
                type="number"
                name="prepTime"
                value={formData.prepTime || ""}
                onChange={handleChange}
                className="input input-bordered w-full"
                placeholder="Preparation Time"
              />
              <input
                type="text"
                name="categories"
                value={formData.categories || ""}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    categories: e.target.value.split(","),
                  })
                }
                className="input input-bordered w-full"
                placeholder="Categories (comma separated)"
              />
              <button type="submit" className="btn btn-primary w-full">
                Update
              </button>
            </form>
            <button
              className="absolute top-2 right-3 text-red-500 text-xl"
              onClick={() => setEditingRecipe(null)}
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyRecipes;
