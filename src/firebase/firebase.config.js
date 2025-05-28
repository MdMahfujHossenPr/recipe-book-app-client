// src/firebase/firebase.config.js

import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  updateProfile as firebaseUpdateProfile
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBtXbVNhDJ1gJLABPF-PTtuB1RvZI-JcC8",
  authDomain: "recipe-book-app-87c1d.firebaseapp.com",
  projectId: "recipe-book-app-87c1d",
  storageBucket: "recipe-book-app-87c1d.appspot.com",
  messagingSenderId: "1094721018115",
  appId: "1:1094721018115:web:777f5aa1d9a131e861f136"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
export default app;
const googleProvider = new GoogleAuthProvider();

const googleSignIn = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;
    console.log("User signed in: ", user);
  } catch (error) {
    console.error("Error signing in with Google: ", error.message);
    alert("Google sign-in failed, please try again.");
  }
};

const updateUserProfile = async (profile) => {
  if (auth.currentUser) {
    try {
      await firebaseUpdateProfile(auth.currentUser, profile);
      console.log("Profile updated successfully");
    } catch (error) {
      console.error("Error updating profile:", error.message);
    }
  } else {
    console.error("No user is logged in");
  }
};

export { auth, googleProvider, googleSignIn, updateUserProfile };
