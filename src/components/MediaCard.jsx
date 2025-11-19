import React, { useState } from "react";
import placeholderImg from "../images/placeholder.png";

export default function MediaCard({ item, onClick }) {
  const [imageError, setImageError] = useState(false);
  const posterUrl =
    item.images && item.images["Poster Art"]
      ? item.images["Poster Art"].url
      : null;

  return (
    <div
      className="group cursor-pointer transition-all duration-300 hover:opacity-75"
      onClick={() => onClick(item)}
    >
      <div className="bg-gray-800 rounded-lg overflow-hidden border-2 border-transparent group-hover:border-white transition-all duration-300">
        <div className="aspect-2/3 relative bg-gray-700">
          {posterUrl && !imageError ? (
            <img
              src={posterUrl}
              alt={item.title}
              className="w-full h-full object-cover"
              onError={() => setImageError(true)}
              loading="lazy"
            />
          ) : (
            <img
              src={placeholderImg}
              alt={item.title}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          )}
        </div>

        <div className="p-4">
          <h3 className="text-white font-semibold text-lg truncate">
            {item.title}
          </h3>
        </div>
      </div>
    </div>
  );
}
