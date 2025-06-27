import React, { useState, useEffect, useRef } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { FaUserCircle, FaBars, FaTimes } from "react-icons/fa";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    navigate("/");
  };

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/all-recipes", label: "All Recipes" },
  ];

  if (user) {
    navLinks.push({ to: "/add-recipe", label: "Add Recipe" });
    navLinks.push({ to: "/my-recipes", label: "My Recipes" });
  }

  const userPhoto = user?.profilePicture || user?.photoURL || null;
  const userName = user?.name || user?.displayName || "User";

  return (
    <nav
      className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-gray-900/90 dark:bg-gray-800/95 shadow-lg transition-all duration-500 border-b border-gray-200 dark:border-gray-700"
      style={{ margin: 0, left: 0, transform: "none" }}
    >
      <div className="flex justify-between h-16 items-center">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 text-3xl font-extrabold text-gray-900 dark:text-white hover:text-gray-700 dark:hover:text-gray-200 transition-shadow duration-300 shadow-gray-900/40 hover:shadow-lg"
        >
          <span className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-black shadow-md border-2 border-blue-400 overflow-hidden">
            <img
              src="/logo.png"
              alt="Logo"
              className="h-10 w-10 object-contain rounded-full"
            />
          </span>
          RecipeBook
        </Link>
        {/* Theme Toggle Button */}
        <div className="ml-4">
          <ThemeToggle />
        </div>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-10 font-medium text-gray-900 dark:text-gray-100">
          {navLinks.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `hover:text-gray-900 dark:hover:text-white transition px-3 py-2 rounded-lg ` +
                (isActive
                  ? "text-white font-semibold bg-gray-800/70 dark:bg-gray-700/80 shadow-md"
                  : "text-gray-900 dark:text-gray-100")
              }
            >
              {label}
            </NavLink>
          ))}

          {user ? (
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                aria-haspopup="true"
                aria-expanded={dropdownOpen}
                className="flex items-center gap-3 focus:outline-none focus:ring-2 focus:ring-gray-200 rounded-lg px-2 py-1 hover:bg-gray-800/30 transition"
              >
                {userPhoto ? (
                  <img
                    src={userPhoto}
                    alt="User profile"
                    className="w-10 h-10 rounded-full border-2 border-gray-200 object-cover hover:brightness-90 transition"
                  />
                ) : (
                  <FaUserCircle className="text-4xl text-gray-100" />
                )}
                <span className="text-white font-semibold">{userName}</span>
              </button>

              {/* Dropdown menu */}
              {dropdownOpen && (
                <div
                  className="absolute right-0 mt-2 w-56 bg-gray-900/95 shadow-xl rounded-2xl py-3 z-50 ring-1 ring-gray-900 ring-opacity-10
                    animate-fadeIn origin-top-right"
                  role="menu"
                  aria-label="User menu"
                >
                  <NavLink
                    to="/my-profile"
                    onClick={() => setDropdownOpen(false)}
                    className="block px-5 py-2 text-gray-100 hover:bg-gray-800/30 rounded-lg"
                    role="menuitem"
                  >
                    My Profile
                  </NavLink>
                  <NavLink
                    to="/update-profile"
                    onClick={() => setDropdownOpen(false)}
                    className="block px-5 py-2 text-gray-100 hover:bg-gray-800/30 rounded-lg"
                    role="menuitem"
                  >
                    Update Profile
                  </NavLink>
                  <NavLink
                    to="/feedback"
                    onClick={() => setDropdownOpen(false)}
                    className="block px-5 py-2 text-gray-100 hover:bg-gray-800/30 rounded-lg"
                    role="menuitem"
                  >
                    Feedback
                  </NavLink>
                  <NavLink
                    to="/help"
                    onClick={() => setDropdownOpen(false)}
                    className="block px-5 py-2 text-gray-100 hover:bg-gray-800/30 rounded-lg"
                    role="menuitem"
                  >
                    Help & Support
                  </NavLink>
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-5 py-2 text-red-200 hover:bg-red-100 rounded-lg font-semibold"
                    role="menuitem"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <NavLink
                to="/login"
                className="text-gray-100 font-semibold hover:underline px-4 py-2 rounded-lg"
              >
                Login
              </NavLink>
              <NavLink
                to="/register"
                className="bg-gray-800 text-white px-5 py-2 rounded-lg hover:bg-gray-900 transition"
              >
                Register
              </NavLink>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-gray-100 hover:text-white focus:outline-none focus:ring-2 focus:ring-gray-200 rounded-lg p-2 transition"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-gray-900/95 shadow-lg border-t border-gray-800 rounded-b-xl animate-fadeIn">
          <div className="flex flex-col py-5 space-y-3 px-6 font-medium text-gray-100">
            {navLinks.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `block py-3 px-5 rounded-lg hover:bg-gray-800/30 transition ${
                    isActive ? "bg-gray-800/70 text-white font-semibold" : ""
                  }`
                }
              >
                {label}
              </NavLink>
            ))}

            {user ? (
              <>
                <NavLink
                  to="/my-profile"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-3 px-5 rounded-lg hover:bg-gray-800/30 transition"
                >
                  My Profile
                </NavLink>
                <NavLink
                  to="/update-profile"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-3 px-5 rounded-lg hover:bg-gray-800/30 transition"
                >
                  Update Profile
                </NavLink>
                <NavLink
                  to="/feedback"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-3 px-5 rounded-lg hover:bg-gray-800/30 transition"
                >
                  Feedback
                </NavLink>
                <NavLink
                  to="/help"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-3 px-5 rounded-lg hover:bg-gray-800/30 transition"
                >
                  Help & Support
                </NavLink>
                <button
                  onClick={() => {
                    handleLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="text-red-200 block text-left py-3 px-5 rounded-lg hover:bg-red-100 transition font-semibold"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <NavLink
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-3 px-5 rounded-lg hover:bg-gray-800/30 transition"
                >
                  Login
                </NavLink>
                <NavLink
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-3 px-5 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition"
                >
                  Register
                </NavLink>
              </>
            )}
          </div>
        </div>
      )}

      {/* Tailwind Animation for fadeIn */}
      <style>
        {`
          @keyframes fadeIn {
            from {opacity: 0; transform: translateY(-10px);}
            to {opacity: 1; transform: translateY(0);}
          }
          .animate-fadeIn {
            animation: fadeIn 0.3s ease forwards;
          }
        `}
      </style>
    </nav>
  );
};

export default Navbar;
