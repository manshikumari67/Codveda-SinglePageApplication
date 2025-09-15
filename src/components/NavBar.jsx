import React from "react";
import { Link, useLocation } from "react-router-dom";

const NavBar = () => {
  const location = useLocation(); // 👈 Get current route

  const isActive = (path) => location.pathname === path;

  return (
    <div className="sticky top-0 z-50 flex items-center justify-between px-6 py-4  bg-purple-100 shadow-[0_6px_8px_-2px_rgba(0,0,0,0.7)]">
      {/* Logo */}
      <h1 className="text-2xl font-bold text-purple-950">CodVeda</h1>

      {/* Desktop Navigation */}
      <nav className="hidden md:block">
        <ul className="flex gap-x-6 text-base font-medium">
          <li>
            <Link
              to="/"
              className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors duration-200 ${
                isActive("/")
                  ? "bg-purple-200 text-purple-900"
                  : "text-gray-700 hover:text-purple-900 hover:bg-purple-200"
              }`}
            >
              <span>Home</span>
            </Link>
          </li>

          <li>
            <Link
              to="/about"
              className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors duration-200 ${
                isActive("/about")
                  ? "bg-purple-200 text-purple-900"
                  : "text-gray-700 hover:text-purple-900 hover:bg-purple-200"
              }`}
            >
              <span>About</span>
            </Link>
          </li>

          <li>
            <Link
              to="/contact"
              className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors duration-200 ${
                isActive("/contact")
                  ? "bg-purple-200 text-purple-900"
                  : "text-gray-700 hover:text-purple-900 hover:bg-purple-200"
              }`}
            >
              <span>Contact</span>
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default NavBar;
