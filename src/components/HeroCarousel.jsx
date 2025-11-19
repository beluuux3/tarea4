import React, { useState, useEffect } from "react";
import placeholderImg from "../images/placeholder.png";

export default function HeroCarousel({ movies }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (movies.length === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % movies.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [movies.length]);

  if (movies.length === 0) return null;

  const currentMovie = movies[currentIndex];
  const posterUrl = currentMovie.images?.["Poster Art"]?.url || placeholderImg;

  return (
    <div className="relative w-full h-[400px] md:h-[500px] overflow-hidden rounded-lg">
      <img
        src={posterUrl}
        alt={currentMovie.title}
        className="w-full h-full object-cover"
        onError={(e) => {
          e.target.src = placeholderImg;
        }}
      />

      {/* Overlay oscuro */}
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>

      {/* Contenido */}
      <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
        <h2 className="text-3xl md:text-5xl font-bold mb-2">
          {currentMovie.title}
        </h2>
        <p className="text-lg md:text-xl text-gray-300 mb-4">
          {currentMovie.releaseYear}
        </p>
        <p className="text-base md:text-lg max-w-2xl line-clamp-3">
          {currentMovie.description}
        </p>
      </div>

      {/* Indicadores */}
      <div className="absolute bottom-4 right-4 flex gap-2">
        {movies.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentIndex ? "bg-white w-8" : "bg-gray-400"
            }`}
            aria-label={`Ir a slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
