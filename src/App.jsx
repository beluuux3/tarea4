import React from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { Routes, Route } from "react-router-dom";
import Inicio from "./pages/Inicio";
import Peliculas from "./pages/Peliculas";
import Series from "./pages/Series";

export default function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />

      <main className="grow">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/peliculas" element={<Peliculas />} />
          <Route path="/series" element={<Series />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}
