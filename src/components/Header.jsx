import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Header() {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <header className="w-full bg-black shadow-lg">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center px-4 py-4">
        <Link
          to="/"
          className="mb-4 md:mb-0 hover:opacity-80 transition-opacity"
        >
          <img
            src="/src/images/logo-gray.png"
            alt="DEMO Streaming"
            className="h-10 md:h-12"
          />
        </Link>

        <nav>
          <ul className="flex gap-6 text-white font-semibold">
            <li>
              <Link
                to="/"
                className={`hover:text-gray-300 transition-colors px-4 py-2 rounded ${
                  isActive("/") ? "bg-gray-800" : ""
                }`}
              >
                Inicio
              </Link>
            </li>
            <li>
              <Link
                to="/series"
                className={`hover:text-gray-300 transition-colors px-4 py-2 rounded ${
                  isActive("/series") ? "bg-gray-800" : ""
                }`}
              >
                Series
              </Link>
            </li>
            <li>
              <Link
                to="/peliculas"
                className={`hover:text-gray-300 transition-colors px-4 py-2 rounded ${
                  isActive("/peliculas") ? "bg-gray-800" : ""
                }`}
              >
                Películas
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
