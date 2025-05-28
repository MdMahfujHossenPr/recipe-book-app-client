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
      user.photoURL ||
      "https://cdn-icons-png.flaticon.com/512/149/149071.png",
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(formatUser(currentUser));
        localStorage.setItem("isLoggedIn", "true");
      } else {
        setUser(null);
        localStorage.setItem("isLoggedIn", "false");
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const login = async (email, password) => {
    if (!email || !password) {
      toast.error("❌ Please provide email and password");
      return;
    }
    try {
      const res = await signInWithEmailAndPassword(auth, email, password);
      setUser(formatUser(res.user));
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
      setUser(formatUser(auth.currentUser));
      toast.success("🎉 Account created successfully!");
    } catch (err) {
      toast.error(`❌ Signup failed: ${err.message}`);
      throw err;
    }
  };

  const googleLogin = async () => {
    try {
      const res = await signInWithPopup(auth, googleProvider);
      setUser(formatUser(res.user));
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
      setUser(formatUser(auth.currentUser));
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
