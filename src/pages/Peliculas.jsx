import React, { useState, useMemo } from "react";
import { useFetchData } from "../hooks/useFetchData";
import Loading from "../components/Loading";
import Error from "../components/Error";
import MediaCard from "../components/MediaCard";
import Modal from "../components/Modal";

export default function Peliculas() {
  const { data, loading, error } = useFetchData();
  const [selectedItem, setSelectedItem] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [yearFilter, setYearFilter] = useState("");

  const filteredAndSortedMovies = useMemo(() => {
    let filtered = data.filter(
      (item) => item.programType === "movie" && item.releaseYear >= 2010
    );

    if (yearFilter) {
      filtered = filtered.filter(
        (item) => item.releaseYear.toString() === yearFilter
      );
    }

    const sorted = filtered.sort((a, b) => a.title.localeCompare(b.title));

    return sorted.slice(0, 20);
  }, [data, yearFilter]);

  const handleCardClick = (item) => {
    setSelectedItem(item);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedItem(null);
  };

  if (loading) return <Loading />;
  if (error) return <Error message={error} />;

  return (
    <div className="min-h-screen bg-gray-900 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-white text-4xl font-bold mb-8">Popular Movies</h1>

        <div className="mb-6">
          <label htmlFor="yearFilter" className="text-white mr-4">
            Filtrar por año:
          </label>
          <input
            id="yearFilter"
            type="number"
            min="2010"
            max={new Date().getFullYear()}
            value={yearFilter}
            onChange={(e) => setYearFilter(e.target.value)}
            placeholder="Todos los años"
            className="bg-gray-800 text-white px-4 py-2 rounded border border-gray-600 focus:outline-none focus:border-white"
          />
          {yearFilter && (
            <button
              onClick={() => setYearFilter("")}
              className="ml-2 text-gray-400 hover:text-white"
            >
              Limpiar
            </button>
          )}
        </div>

        {filteredAndSortedMovies.length === 0 ? (
          <p className="text-gray-400 text-center text-xl">
            No se encontraron películas
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {filteredAndSortedMovies.map((item, index) => (
              <MediaCard
                key={`${item.title}-${index}`}
                item={item}
                onClick={handleCardClick}
              />
            ))}
          </div>
        )}
      </div>

      <Modal show={showModal} onClose={handleCloseModal} item={selectedItem} />
    </div>
  );
}
