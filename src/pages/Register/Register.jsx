import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FaGoogle } from "react-icons/fa";
import {
  getAuth,
  createUserWithEmailAndPassword,
  updateProfile,
  signInWithPopup,
  GoogleAuthProvider,
} from "firebase/auth";
import app from "../../firebase/firebase.config";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import { useAuth } from "../../context/AuthContext";
import Lottie from "lottie-react";
import registerLottie from "../../assets/lotties/register.json";

const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    photoURL: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({ password: "", form: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { setUser } = useAuth();

  // পাসওয়ার্ড যাচাই
  const validatePassword = (pwd) => {
    if (pwd.length < 6) return "Password must be at least 6 characters";
    if (!/[A-Z]/.test(pwd)) return "Must include at least one uppercase letter";
    return "";
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // This function sends user data to the backend after registration
  const sendUserToBackend = async (user, method, password = "") => {
    try {
      const name = user.displayName || formData.name || "";
      const email = user.email || formData.email || "";
      const photoURL =
        user.photoURL ||
        formData.photoURL ||
        "https://i.ibb.co/2kRZ1Z5/default-avatar.png";
      const pwd =
        method === "manual" ? password || formData.password || "" : "";
      const res = await fetch(
        "https://recipe-book-app-server-ecru.vercel.app/api/users",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name,
            email,
            photoURL,
            password: pwd,
            method: method || "manual",
          }),
          credentials: "include",
        }
      );
      const data = await res.json();
      if (!res.ok) {
        window.dispatchEvent(
          new CustomEvent("show-toast", {
            detail: { type: "error", message: data.message || "Backend error" },
          })
        );
        setErrors((prev) => ({
          ...prev,
          form: data.message || "Backend error",
        }));
        return;
      }
    } catch (err) {
      // Use toast instead of alert for error
      window.dispatchEvent(
        new CustomEvent("show-toast", {
          detail: { type: "error", message: err.message || "Backend error" },
        })
      );
      throw err;
    }
  };

  // ম্যানুয়াল রেজিস্টার সাবমিট
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({ password: "", form: "" });

    const pwdError = validatePassword(formData.password);
    if (pwdError) {
      setErrors((prev) => ({ ...prev, password: pwdError }));
      return;
    }

    setLoading(true);

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );
      const user = userCredential.user;

      await updateProfile(user, {
        displayName: formData.name,
        photoURL:
          formData.photoURL || "https://i.ibb.co/2kRZ1Z5/default-avatar.png",
      });
      // Don't wait for user.reload(); use formData for instant UI update
      await sendUserToBackend(user, "manual", formData.password);

      const nameToSet = formData.name;
      const photoToSet =
        formData.photoURL || "https://i.ibb.co/2kRZ1Z5/default-avatar.png";

      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem(
        "user",
        JSON.stringify({
          uid: user.uid,
          name: nameToSet,
          email: user.email,
          profilePicture: photoToSet,
          authProvider: "manual",
        })
      );
      if (typeof setUser === "function") {
        setUser({
          uid: user.uid,
          name: nameToSet,
          email: user.email,
          profilePicture: photoToSet,
          authProvider: "manual",
        });
        window.dispatchEvent(new Event("storage"));
      }

      window.dispatchEvent(
        new CustomEvent("show-toast", {
          detail: { type: "success", message: "Account Created Successfully!" },
        })
      );

      navigate("/");
    } catch (err) {
      let errorMsg = err.message;
      if (err.code === "auth/email-already-in-use") {
        errorMsg =
          "This email is already registered. Please login or use another email.";
      } else if (err.code === "auth/invalid-email") {
        errorMsg = "Invalid email address.";
      } else if (err.code === "auth/weak-password") {
        errorMsg = "Password should be at least 6 characters.";
      }
      setErrors((prev) => ({ ...prev, form: errorMsg }));
      window.dispatchEvent(
        new CustomEvent("show-toast", {
          detail: { type: "error", message: errorMsg || "Signup Failed" },
        })
      );
    } finally {
      setLoading(false);
    }
  };

  // গুগল সাইন-ইন হ্যান্ডলার
  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      await sendUserToBackend(user, "google");

      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem(
        "user",
        JSON.stringify({
          uid: user.uid,
          name: user.displayName,
          email: user.email,
          profilePicture: user.photoURL,
          authProvider: "google",
        })
      );
      if (typeof setUser === "function") {
        setUser({
          uid: user.uid,
          name: user.displayName,
          email: user.email,
          profilePicture: user.photoURL,
          authProvider: "google",
        });
        window.dispatchEvent(new Event("storage"));
      }

      window.dispatchEvent(
        new CustomEvent("show-toast", {
          detail: { type: "success", message: "Google Signup Successful!" },
        })
      );

      navigate("/");
    } catch (err) {
      setErrors((prev) => ({ ...prev, form: err.message }));
      window.dispatchEvent(
        new CustomEvent("show-toast", {
          detail: {
            type: "error",
            message: err.message || "Google Signup Failed",
          },
        })
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen flex items-center justify-center bg-black px-4">
        <Lottie
          animationData={registerLottie}
          style={{
            width: "100%",
            maxWidth: 400,
            minWidth: 200,
            height: "auto",
          }}
          loop={true}
        />
        <div className="bg-gray-900 p-8 rounded-md shadow-lg w-full max-w-sm">
          <h2 className="text-2xl font-semibold text-blue-500 mb-6 text-center">
            Register
          </h2>

          {errors.form && (
            <div className="text-red-500 text-sm mb-4">{errors.form}</div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-blue-400"
              >
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                required
                className="mt-1 block w-full px-3 py-2 border border-gray-600 rounded-md shadow-sm bg-gray-800 text-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label
                htmlFor="photoURL"
                className="block text-sm font-medium text-blue-400"
              >
                Photo URL (optional)
              </label>
              <input
                id="photoURL"
                name="photoURL"
                type="text"
                value={formData.photoURL}
                onChange={handleChange}
                className="mt-1 block w-full px-3 py-2 border border-gray-600 rounded-md shadow-sm bg-gray-800 text-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-blue-400"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="mt-1 block w-full px-3 py-2 border border-gray-600 rounded-md shadow-sm bg-gray-800 text-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-blue-400"
              >
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                required
                className={`mt-1 block w-full px-3 py-2 border rounded-md shadow-sm bg-gray-800 text-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.password ? "border-red-500" : "border-gray-600"
                }`}
              />
              {errors.password && (
                <p className="text-red-500 text-xs mt-1">{errors.password}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md transition"
            >
              {loading ? "Loading..." : "Register"}
            </button>
          </form>

          <div className="mt-4 flex items-center justify-center space-x-3">
            <hr className="w-1/3 border-gray-600" />
            <span className="text-blue-400 font-semibold">OR</span>
            <hr className="w-1/3 border-gray-600" />
          </div>

          <button
            onClick={handleGoogleLogin}
            disabled={loading}
            className="mt-4 flex items-center justify-center space-x-2 w-full border border-blue-600 text-blue-400 py-2 rounded-md hover:bg-blue-600 hover:text-white transition"
          >
            <FaGoogle />
            <span>Continue with Google</span>
          </button>

          <p className="mt-4 text-center text-blue-400">
            Already have an account?{" "}
            <Link to="/login" className="font-semibold underline">
              Login here
            </Link>
          </p>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Register;
