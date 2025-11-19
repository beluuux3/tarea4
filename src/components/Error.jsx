import React from "react";

export default function Error({ message }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <div className="text-center max-w-md px-4">
        <p className="text-white text-2xl mb-4">Oops, algo salió mal...</p>
        <p className="text-gray-400 text-lg">
          {message || "No se pudo cargar el contenido"}
        </p>
      </div>
    </div>
  );
}
