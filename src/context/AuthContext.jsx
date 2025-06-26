import React, { createContext, useContext, useState, useEffect } from "react";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signOut,
  signInWithPopup,
  updateProfile,
} from "firebase/auth";
import { auth, googleProvider } from "../firebase/firebase.config";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const formatUser = (user) => ({
    uid: user.uid,
    email: user.email,
    name: user.displayName || "User Name",
    profilePicture:
      user.photoURL || "https://cdn-icons-png.flaticon.com/512/149/149071.png",
  });

  useEffect(() => {
    // Listen for manual login/register from other tabs or programmatic updates
    const syncUser = () => {
      const localUser = localStorage.getItem("user");
      if (localUser) {
        setUser(JSON.parse(localUser));
      } else {
        setUser(null);
      }
    };
    window.addEventListener("storage", syncUser);
    // On mount, check localStorage for user (for manual login)
    const localUser = localStorage.getItem("user");
    if (localUser) {
      setUser(JSON.parse(localUser));
    }
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        const formatted = formatUser(currentUser);
        setUser(formatted);
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("user", JSON.stringify(formatted));
      } else {
        // Check if local user is a Firebase user (has uid)
        const localUser = localStorage.getItem("user");
        let parsedUser = null;
        try {
          parsedUser = localUser ? JSON.parse(localUser) : null;
        } catch {}
        if (parsedUser && parsedUser.authProvider === "manual") {
          // Manual user, keep logged in
          setUser(parsedUser);
        } else if (parsedUser && parsedUser.uid) {
          // Firebase user deleted or signed out, so log out
          setUser(null);
          localStorage.setItem("isLoggedIn", "false");
          localStorage.removeItem("user");
        } else {
          setUser(null);
          localStorage.setItem("isLoggedIn", "false");
          localStorage.removeItem("user");
        }
      }
      setLoading(false);
    });
    return () => {
      unsubscribe();
      window.removeEventListener("storage", syncUser);
    };
  }, []);

  // When user logs in or registers manually, also update localStorage
  const login = async (email, password) => {
    if (!email || !password) {
      toast.error("❌ Please provide email and password");
      return;
    }
    try {
      const res = await signInWithEmailAndPassword(auth, email, password);
      const formatted = formatUser(res.user);
      setUser(formatted);
      localStorage.setItem("user", JSON.stringify(formatted));
      localStorage.setItem("isLoggedIn", "true");
      toast.success("✅ Logged in successfully!");
    } catch (err) {
      toast.error(`❌ Login failed: ${err.message}`);
      throw err;
    }
  };

  const signup = async (email, password, name = null, photoURL = null) => {
    if (!email || !password) {
      toast.error("❌ Please provide email and password");
      return;
    }
    try {
      const res = await createUserWithEmailAndPassword(auth, email, password);
      if (name || photoURL) {
        await updateProfile(res.user, {
          displayName: name || "",
          photoURL: photoURL || "",
        });
        await auth.currentUser.reload();
      }
      const formatted = formatUser(auth.currentUser);
      setUser(formatted);
      localStorage.setItem("user", JSON.stringify(formatted));
      localStorage.setItem("isLoggedIn", "true");
      toast.success("🎉 Account created successfully!");
    } catch (err) {
      toast.error(`❌ Signup failed: ${err.message}`);
      throw err;
    }
  };

  const googleLogin = async () => {
    try {
      const res = await signInWithPopup(auth, googleProvider);
      const formatted = formatUser(res.user);
      setUser(formatted);
      localStorage.setItem("user", JSON.stringify(formatted));
      localStorage.setItem("isLoggedIn", "true");
      toast.success("🎉 Logged in with Google!");
    } catch (err) {
      toast.error(`❌ Google login failed: ${err.message}`);
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      setUser(null);
      localStorage.setItem("isLoggedIn", "false");
      toast.info("👋 Logged out!");
    } catch (err) {
      toast.error("❌ Logout failed!");
    }
  };

  const updateUserProfile = async ({ name, photoURL }) => {
    if (!auth.currentUser) {
      toast.error("❌ User not logged in");
      return;
    }
    try {
      await updateProfile(auth.currentUser, {
        displayName: name,
        photoURL: photoURL,
      });
      await auth.currentUser.reload();
      const formatted = formatUser(auth.currentUser);
      setUser(formatted);
      localStorage.setItem("user", JSON.stringify(formatted));
      toast.success("✅ Profile updated successfully!");
    } catch (error) {
      toast.error(`❌ Profile update failed: ${error.message}`);
      throw error;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        signup,
        logout,
        googleLogin,
        updateUserProfile,
      }}
    >
      {!loading && children}
    </AuthContext.Provider>
  );
};
