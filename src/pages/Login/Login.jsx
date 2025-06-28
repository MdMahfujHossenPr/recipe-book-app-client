import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../../firebase/firebase.config";
import { FaGoogle } from "react-icons/fa";
import { MdLockOutline, MdEmail } from "react-icons/md";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import { useAuth } from "../../context/AuthContext";
import { Player } from "@lottiefiles/react-lottie-player";
import LoginLottie from "../../assets/lotties/login.json";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { setUser } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("❌ Email and password are required!");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(
        "https://recipe-book-app-server-ecru.vercel.app/api/users/login",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password, method: "manual" }),
        }
      );
      const data = await res.json();
      if (res.ok && data?.user) {
        const userObj = {
          uid: data.user._id || "",
          email: data.user.email || email,
          name: data.user.name || email,
          profilePicture:
            data.user.photoURL || "https://i.ibb.co/2kRZ1Z5/default-avatar.png",
          authProvider: "manual",
        };
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("user", JSON.stringify(userObj));
        if (typeof setUser === "function") setUser(userObj);
        window.dispatchEvent(new Event("storage")); // Force update for all tabs/components
        toast.success("✅ Login successful!");
        setTimeout(() => navigate("/"), 1200);
      } else {
        toast.error(data?.message || "❌ Invalid credentials");
      }
    } catch {
      toast.error("❌ Server error, please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      const res = await fetch(
        "https://recipe-book-app-server-ecru.vercel.app/api/users/login",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: user.email,
            name: user.displayName,
            method: "google",
          }),
        }
      );
      const data = await res.json();
      if (res.ok && data?.user) {
        const userObj = {
          uid: data.user._id || "",
          email: data.user.email || user.email,
          name: data.user.name || user.displayName || user.email,
          profilePicture:
            data.user.photoURL ||
            user.photoURL ||
            "https://i.ibb.co/2kRZ1Z5/default-avatar.png",
        };
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("user", JSON.stringify(userObj));
        setUser && setUser(userObj);
        toast.success("✅ Google login successful!");
        setTimeout(() => navigate("/"), 1200);
      } else {
        toast.error(data?.message || "❌ Google login failed");
      }
    } catch {
      toast.error("❌ Google sign-in failed.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-black">
      <Navbar />
      <div className="flex-grow flex flex-col md:flex-row items-center justify-center my-12 md:my-32 gap-8">
        <div className="flex flex-col items-center justify-center w-full md:w-auto">
          <Player
            autoplay
            loop
            src={LoginLottie}
            style={{
              width: "100%",
              maxWidth: 480,
              minWidth: 220,
              height: "auto",
              maxHeight: 520,
            }}
            className="w-full md:w-[480px] h-auto max-h-[520px]"
          />
        </div>
        <div className="bg-[#18181b] p-6 md:p-10 rounded-xl shadow-2xl w-full max-w-lg">
          <h2 className="text-3xl font-semibold text-blue-500 mb-8 text-center">
            Login to Your Account
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                className="block text-sm font-medium text-blue-400"
                htmlFor="email"
              >
                <MdEmail className="inline-block mr-2 text-blue-400" /> Email
                Address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="mt-2 block w-full px-4 py-3 border border-blue-500 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-600 text-blue-300 bg-gray-800 placeholder:text-blue-300 transition-all"
              />
            </div>
            <div>
              <label
                className="block text-sm font-medium text-blue-400"
                htmlFor="password"
              >
                <MdLockOutline className="inline-block mr-2 text-blue-400" />{" "}
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="mt-2 block w-full px-4 py-3 border border-blue-500 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-600 text-blue-300 bg-gray-800 placeholder:text-blue-300 transition-all"
              />
            </div>
            <div className="flex justify-between">
              <Link
                to="/forget-password"
                className="text-sm text-blue-400 hover:text-blue-600"
              >
                Forgot password?
              </Link>
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-all duration-300"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Log In"}
            </button>
          </form>

          <div className="my-6 flex items-center justify-center text-sm text-blue-400">
            Or
          </div>

          <button
            onClick={handleGoogleLogin}
            className="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 transition-all duration-300 flex items-center justify-center"
          >
            <FaGoogle className="mr-2" /> Continue with Google
          </button>

          <p className="text-center text-sm mt-4 text-blue-400">
            Don't have an account?{" "}
            <Link to="/register" className="text-blue-500 hover:text-blue-600">
              Register here
            </Link>
          </p>
        </div>
      </div>
      <Footer />
      <ToastContainer position="top-center" autoClose={3000} hideProgressBar />
    </div>
  );
};

export default Login;
