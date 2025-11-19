import React from "react";
import { Link } from "react-router-dom";
import facebookIcon from "../images/social/facebook-white.svg";
import twitterIcon from "../images/social/twitter-white.svg";
import instagramIcon from "../images/social/instagram-white.svg";
import appStoreIcon from "../images/store/app-store.svg";
import playStoreIcon from "../images/store/play-store.svg";
import windowsStoreIcon from "../images/store/windows-store.svg";

export default function Footer() {
  return (
    <footer className="w-full bg-black mt-12 py-8 px-4 border-t border-gray-800">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-6">
          <div>
            <h3 className="text-white font-bold text-lg mb-4">Navegación</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Inicio
                </Link>
              </li>
              <li>
                <Link
                  to="/series"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Series
                </Link>
              </li>
              <li>
                <Link
                  to="/peliculas"
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  Películas
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-4">Síguenos</h3>
            <div className="flex gap-4">
              <a
                href="#"
                className="hover:opacity-80 transition-opacity"
                aria-label="Facebook"
              >
                <img src={facebookIcon} alt="Facebook" className="h-8 w-8" />
              </a>
              <a
                href="#"
                className="hover:opacity-80 transition-opacity"
                aria-label="Twitter"
              >
                <img src={twitterIcon} alt="Twitter" className="h-8 w-8" />
              </a>
              <a
                href="#"
                className="hover:opacity-80 transition-opacity"
                aria-label="Instagram"
              >
                <img src={instagramIcon} alt="Instagram" className="h-8 w-8" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-4">
              Descarga la app
            </h3>
            <div className="flex flex-col gap-3">
              <a
                href="#"
                className="hover:opacity-80 transition-opacity"
                aria-label="Descargar en App Store"
              >
                <img src={appStoreIcon} alt="App Store" className="h-10" />
              </a>
              <a
                href="#"
                className="hover:opacity-80 transition-opacity"
                aria-label="Descargar en Play Store"
              >
                <img src={playStoreIcon} alt="Play Store" className="h-10" />
              </a>
              <a
                href="#"
                className="hover:opacity-80 transition-opacity"
                aria-label="Descargar en Windows Store"
              >
                <img
                  src={windowsStoreIcon}
                  alt="Windows Store"
                  className="h-10"
                />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6 text-center">
          <p className="text-gray-500 text-sm">
            © Tarea 4 demo Stream Movies BMSR
          </p>
        </div>
      </div>
    </footer>
  );
}
