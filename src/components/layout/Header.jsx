import React from "react";
import { NavLink } from "react-router-dom";

const Header = () => {
  const navLinkClass = ({ isActive }) =>
    isActive
      ? "text-green-600 font-semibold border-b-2 border-green-600 pb-1"
      : "text-gray-900  ";

  return (
    <div>
      <header className="bg-white shadow-md w-full sticky top-0 z-50">
        <div className="container mx-auto flex items-center justify-between px-6 py-4">
          {/* Logo */}
          <NavLink to="/" className="text-4xl font-bold text-green-500">
            MovieVerse
          </NavLink>

          {/* Navigation */}
          <nav className="flex gap-10">
            <NavLink to="/" className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/movie" className={navLinkClass}>
              Movie
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              About
            </NavLink>
            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>
          </nav>

          {/* Auth Buttons */}
          <div className="flex items-center gap-4">
            <NavLink to="/signin">
              <button className="text-gray-900 hover:text-green-600 px-4 py-2 transition">
                Sign In
              </button>
            </NavLink>
            <NavLink to="/signup">
              <button className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition">
                Sign Up
              </button>
            </NavLink>
          </div>
        </div>
      </header>
    </div>
  );
};

export default Header;
