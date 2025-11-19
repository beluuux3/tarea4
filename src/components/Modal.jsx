import React, { useEffect } from "react";

export default function Modal({ show, onClose, item }) {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (show) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [show, onClose]);

  if (!show || !item) return null;

  return (
    <div
      className="fixed inset-0 bg-black/75 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-gray-900 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white text-3xl font-bold hover:text-gray-300 z-10"
            aria-label="Cerrar"
          >
            ×
          </button>

          {item.images && item.images["Poster Art"] && (
            <img
              src={item.images["Poster Art"].url}
              alt={item.title}
              className="w-[200px] h-auto rounded-t-lg justify-center mx-auto mt-6"
            />
          )}

          <div className="p-6">
            <h2 className="text-white text-3xl font-bold mb-2">{item.title}</h2>

            {item.releaseYear && (
              <p className="text-gray-400 text-lg mb-4">{item.releaseYear}</p>
            )}

            {item.description && (
              <p className="text-gray-300 text-base leading-relaxed">
                {item.description}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
