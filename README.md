# 🍲 Recipe Book App

Live Website: [https://recipes-books-apps.netlify.app)  
Live Server (Vercel): [https://recipe-book-app-server-ecru.vercel.app)

## ✨ Features

- 🔐 **Authentication with Firebase**: Secure user login/registration with email-password and Google authentication.
- 📚 **Add, View & Manage Recipes**: Logged-in users can add recipes, view recipe details, and manage (update/delete) their own recipes.
- 💖 **Like & Wishlist System**: Users can like others' recipes (not their own). The app shows a dynamic "Top Recipes" section based on likes.
- 🔍 **Filter by Cuisine Type**: Easily filter all recipes using cuisine-based dropdown (e.g., Italian, Mexican).
- 🌗 **Dark/Light Theme Toggle**: Switch between light and dark themes for a personalized experience.
- 📱 **Fully Responsive Design**: Smooth experience across all devices — mobile, tablet, and desktop.

---

## 🧠 Tech Stack

### Client
- **React JS**
- **Tailwind CSS & DaisyUI**
- **Firebase Authentication**
- **React Router DOM**
- **Lottie React**
- **React Simple Typewriter**
- **React Awesome Reveal**
- **React Tooltip**
- **SweetAlert2 & React Toastify**

### Server
- **Node.js**
- **Express.js**
- **MongoDB (Mongoose)**
- **CORS, dotenv**

---

## 🛠️ Main Functionalities

### 🧭 Navigation
- `Home`, `All Recipes`, `Add Recipe`, `My Recipes`
- Auth-based conditional nav: Login/Register or User Avatar with Dropdown (Name + Logout)

### 🏠 Home Page
- Banner/Slider
- Top 6 Liked Recipes (MongoDB sorted by likeCount)
- Two Extra Static Sections
- See All Recipes button

### 🔐 Authentication
- Firebase Auth with Google
- Secure Private Routes: Add Recipe, My Recipes, Recipe Details
- Form Validation (Strong Password: 1 Uppercase, 1 Lowercase, min 6 chars)
- Error handling via custom Toasts (no browser alerts)

### 🍽️ Recipes
- Add Recipes with Image, Title, Ingredients, Instructions, Cuisine Type, Categories, Time
- All Recipes Page: 4-column layout showing all users' recipes
- Details Page: All data shown + Like Button (User can’t like own recipe)
- My Recipes: Only own recipes. Update modal & Delete functionality
- Cuisine Filter on All Recipes page

### ⚙️ Special Features
- Light/Dark Mode Toggle
- Lottie Animations, Typewriter Effect, Reveal Animations
- Protected Routes don’t redirect to login on refresh
- Custom 404 Page (Food-themed, no navbar/footer)
- SweetAlerts & Toasts instead of default alert

---

## 🔐 Environment Variables Used

```env
VITE_API_URL=https://your-server-url.vercel.app
VITE_FIREBASE_API_KEY=xxxxxxxxxxxxxxxxxxxxxxxxxx
VITE_FIREBASE_AUTH_DOMAIN=your-app.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-app
VITE_FIREBASE_STORAGE_BUCKET=your-app.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=xxxxxxxxxxxx
VITE_FIREBASE_APP_ID=1:xxxxxxxxxxxx:web:xxxxxxxxxxxx
