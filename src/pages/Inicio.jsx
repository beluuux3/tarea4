import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import { useFetchData } from "../hooks/useFetchData";
import Loading from "../components/Loading";
import Error from "../components/Error";
import HeroCarousel from "../components/HeroCarousel";
import MediaCard from "../components/MediaCard";

export default function Inicio() {
  const { data, loading, error } = useFetchData();

  const heroMovies = useMemo(() => {
    const movies = data.filter(
      (item) => item.programType === "movie" && item.releaseYear >= 2010
    );
    return movies.slice(0, 5);
  }, [data]);

  const recommendedMovies = useMemo(() => {
    const movies = data.filter(
      (item) => item.programType === "movie" && item.releaseYear >= 2010
    );
    return movies.sort((a, b) => a.title.localeCompare(b.title)).slice(0, 6);
  }, [data]);

  const recommendedSeries = useMemo(() => {
    const series = data.filter(
      (item) => item.programType === "series" && item.releaseYear >= 2010
    );
    return series.sort((a, b) => a.title.localeCompare(b.title)).slice(0, 6);
  }, [data]);

  if (loading) return <Loading />;
  if (error) return <Error message={error} />;

  return (
    <div className="min-h-screen bg-gray-900">
      <div className="w-full px-4 pt-8">
        <div className="max-w-7xl mx-auto">
          <HeroCarousel movies={heroMovies} />
        </div>
      </div>

      <div className="w-full px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-white text-3xl md:text-4xl font-bold text-center mb-8">
            Explora
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Link
              to="/series"
              className="group relative overflow-hidden rounded-lg bg-linear-to-br from-blue-600 to-purple-700 p-8 h-64 flex items-center justify-center transition-transform duration-300 hover:scale-105 hover:shadow-2xl"
            >
              <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              <div className="relative text-center">
                <h2 className="text-white text-3xl md:text-4xl font-bold mb-2">
                  SERIES
                </h2>
                <p className="text-gray-200 text-lg">
                  Explora las mejores series
                </p>
              </div>
            </Link>

            <Link
              to="/peliculas"
              className="group relative overflow-hidden rounded-lg bg-linear-to-br from-red-600 to-pink-700 p-8 h-64 flex items-center justify-center transition-transform duration-300 hover:scale-105 hover:shadow-2xl"
            >
              <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              <div className="relative text-center">
                <h2 className="text-white text-3xl md:text-4xl font-bold mb-2">
                  PELÍCULAS
                </h2>
                <p className="text-gray-200 text-lg">
                  Descubre grandes películas
                </p>
              </div>
            </Link>
          </div>
        </div>
      </div>

      <div className="w-full px-4 py-8 bg-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-white text-2xl md:text-3xl font-bold">
              Películas Recomendadas
            </h2>
            <Link
              to="/peliculas"
              className="text-blue-400 hover:text-blue-300 transition-colors"
            >
              Ver todas →
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {recommendedMovies.map((item, index) => (
              <MediaCard
                key={`movie-${item.title}-${index}`}
                item={item}
                onClick={() => {}}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="w-full px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-white text-2xl md:text-3xl font-bold">
              Series Recomendadas
            </h2>
            <Link
              to="/series"
              className="text-purple-400 hover:text-purple-300 transition-colors"
            >
              Ver todas →
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {recommendedSeries.map((item, index) => (
              <MediaCard
                key={`series-${item.title}-${index}`}
                item={item}
                onClick={() => {}}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
