import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home/Home";
import RecipeDetails from "../pages/RecipeDetails/RecipeDetails";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import MyProfile from "../pages/MyProfile/MyProfile";
import UpdateProfile from "../pages/UpdateProfile/UpdateProfile";
import HelpAndSupport from "../pages/HelpAndSupport/HelpAndSupport";
import Feedback from "../pages/Feedback/Feedback";
import ErrorPage from "../pages/ErrorPage/ErrorPage";
import PrivateRoute from "./PrivateRoute";
import MyRecipes from "../pages/MyRecipes/MyRecipes";
import AddRecipe from "../pages/AddRecipe/AddRecipe";
import AllRecipes from "../pages/AllRecipes/AllRecipes";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <ErrorPage />,
    children: [
      { path: "/", 
        element: <Home /> 
      },
      { path: "/all-recipes", 
        element: <AllRecipes /> 
      },
      { path: "/my-recipes",
        element: <MyRecipes />
      },
      { path: "/add-recipe",
        element: 
          <PrivateRoute>
            <AddRecipe />
          </PrivateRoute>
      },
      {
        path: "/recipes/:id",
        element: (
          <PrivateRoute>
            <RecipeDetails />
          </PrivateRoute>
        ),
      },
      {
        path: "/my-profile",
        element: (
          <PrivateRoute>
            <MyProfile />
          </PrivateRoute>
        ),
      },
      {
        path: "/update-profile",
        element: (
          <PrivateRoute>
            <UpdateProfile />
          </PrivateRoute>
        ),
      },
    ],
  },
  { path: "/login", 
    element: <Login /> 
  },
  { path: "/register", 
    element: <Register /> 
  },
  { path: "/feedback", 
    element: <Feedback/> 
  },
  { path: "/help", 
    element: <HelpAndSupport/>
  },
]);

export default router;

