import React, { useState, useEffect, useRef } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { FaUserCircle, FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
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

  // Change navbar style on scroll
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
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
      className={`fixed w-full top-4 left-0 z-50 transition-all duration-500
        ${
          scrolled
            ? "backdrop-blur-md bg-white/50 shadow-lg translate-y-0"
            : "bg-white/30 shadow-none -translate-y-4"
        } rounded-xl max-w-7xl mx-auto px-6 sm:px-8 lg:px-12`}
      style={{ margin: "0 auto", left: "50%", transform: "translateX(-50%)" }}
    >
      <div className="flex justify-between h-16 items-center">
        {/* Logo */}
        <Link
          to="/"
          className="text-3xl font-extrabold text-blue-700 hover:text-blue-800 transition-shadow duration-300 shadow-blue-400/70 hover:shadow-lg"
        >
          RecipeBook <span role="img" aria-label="bowl">🍲</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-10 font-medium text-gray-700">
          {navLinks.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `hover:text-blue-700 transition px-3 py-2 rounded-lg ${
                  isActive
                    ? "text-blue-700 font-semibold bg-blue-100 shadow-md"
                    : "text-gray-700"
                }`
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
                className="flex items-center gap-3 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded-lg px-2 py-1 hover:bg-blue-50 transition"
              >
                {userPhoto ? (
                  <img
                    src={userPhoto}
                    alt="User profile"
                    className="w-10 h-10 rounded-full border-2 border-blue-600 object-cover hover:brightness-90 transition"
                  />
                ) : (
                  <FaUserCircle className="text-4xl text-gray-600" />
                )}
                <span className="text-blue-800 font-semibold">{userName}</span>
              </button>

              {/* Dropdown menu */}
              {dropdownOpen && (
                <div
                  className="absolute right-0 mt-2 w-56 bg-white shadow-xl rounded-2xl py-3 z-50 ring-1 ring-black ring-opacity-5
                    animate-fadeIn origin-top-right"
                  role="menu"
                  aria-label="User menu"
                >
                  <NavLink
                    to="/my-profile"
                    onClick={() => setDropdownOpen(false)}
                    className="block px-5 py-2 text-gray-700 hover:bg-blue-100 rounded-lg"
                    role="menuitem"
                  >
                    My Profile
                  </NavLink>
                  <NavLink
                    to="/update-profile"
                    onClick={() => setDropdownOpen(false)}
                    className="block px-5 py-2 text-gray-700 hover:bg-blue-100 rounded-lg"
                    role="menuitem"
                  >
                    Update Profile
                  </NavLink>
                  <NavLink
                    to="/feedback"
                    onClick={() => setDropdownOpen(false)}
                    className="block px-5 py-2 text-gray-700 hover:bg-blue-100 rounded-lg"
                    role="menuitem"
                  >
                    Feedback
                  </NavLink>
                  <NavLink
                    to="/help"
                    onClick={() => setDropdownOpen(false)}
                    className="block px-5 py-2 text-gray-700 hover:bg-blue-100 rounded-lg"
                    role="menuitem"
                  >
                    Help & Support
                  </NavLink>
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-5 py-2 text-red-600 hover:bg-red-100 rounded-lg font-semibold"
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
                className="text-blue-700 font-semibold hover:underline px-4 py-2 rounded-lg"
              >
                Login
              </NavLink>
              <NavLink
                to="/register"
                className="bg-blue-700 text-white px-5 py-2 rounded-lg hover:bg-blue-800 transition"
              >
                Register
              </NavLink>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-gray-700 hover:text-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 rounded-lg p-2 transition"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/90 shadow-lg border-t border-gray-200 rounded-b-xl animate-fadeIn">
          <div className="flex flex-col py-5 space-y-3 px-6 font-medium text-gray-700">
            {navLinks.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `block py-3 px-5 rounded-lg hover:bg-blue-100 transition ${
                    isActive ? "bg-blue-100 text-blue-700 font-semibold" : ""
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
                  className="block py-3 px-5 rounded-lg hover:bg-blue-100 transition"
                >
                  My Profile
                </NavLink>
                <NavLink
                  to="/update-profile"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-3 px-5 rounded-lg hover:bg-blue-100 transition"
                >
                  Update Profile
                </NavLink>
                <NavLink
                  to="/feedback"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-3 px-5 rounded-lg hover:bg-blue-100 transition"
                >
                  Feedback
                </NavLink>
                <NavLink
                  to="/help"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-3 px-5 rounded-lg hover:bg-blue-100 transition"
                >
                  Help & Support
                </NavLink>
                <button
                  onClick={() => {
                    handleLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="text-red-600 block text-left py-3 px-5 rounded-lg hover:bg-red-100 transition font-semibold"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <NavLink
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-3 px-5 rounded-lg hover:bg-blue-100 transition"
                >
                  Login
                </NavLink>
                <NavLink
                  to="/register"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-3 px-5 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition"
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
