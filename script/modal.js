// ==========================================================================
// modal.js — Modale de détails (synopsis, genres) au clic sur une carte
// ==========================================================================

import { getMovieDetails } from "./api.js";
import { getRatingClass, formatDate } from "./rendu.js";

const modalEl = document.getElementById("movie-modal");
const modalOverlayEl = document.getElementById("modal-overlay");
const modalCloseBtn = document.getElementById("modal-close");

const posterEl = document.getElementById("modal-poster");
const titleEl = document.getElementById("modal-title");
const releaseDateEl = document.getElementById("modal-release-date");
const ratingEl = document.getElementById("modal-rating");
const genresEl = document.getElementById("modal-genres");
const overviewEl = document.getElementById("modal-overview");

const PLACEHOLDER_IMAGE =
  "https://via.placeholder.com/500x750/1e293b/94a3b8?text=Pas+d%27affiche";

/**
 * Branche les événements de la modale (délégation + fermeture).
 * À appeler une seule fois au démarrage.
 */
export function initModal() {
  // Délégation sur document : fonctionne pour toute carte, quelle que soit
  // la grille dans laquelle elle se trouve (populaires, recherche, futurs favoris)
  document.addEventListener("click", (e) => {
    const card = e.target.closest(".movie-card");
    if (!card) return;

    const movieId = Number(card.dataset.id);
    openModal(movieId);
  });

  modalCloseBtn.addEventListener("click", closeModal);
  modalOverlayEl.addEventListener("click", closeModal);
}

/**
 * Récupère les détails d'un film et affiche la modale remplie.
 * @param {number} movieId
 */
async function openModal(movieId) {
  try {
    const movie = await getMovieDetails(movieId);
    fillModal(movie);
    showModal();
  } catch (error) {
    console.error("Impossible d'afficher les détails du film :", error);
  }
}

/**
 * Remplit le contenu de la modale avec les données d'un film.
 * @param {Object} movie
 */
function fillModal(movie) {
  posterEl.src = movie.posterUrl || PLACEHOLDER_IMAGE;
  posterEl.alt = movie.title;

  titleEl.textContent = movie.title;

  releaseDateEl.textContent = movie.release_date
    ? formatDate(movie.release_date)
    : "Date inconnue";

  ratingEl.className = `modal-rating ${getRatingClass(movie.vote_average)}`;
  ratingEl.textContent = `★ ${movie.vote_average.toFixed(1)}`;

  genresEl.innerHTML = "";
  (movie.genres || []).forEach((genre) => {
    const tag = document.createElement("span");
    tag.className = "genre-tag";
    tag.textContent = genre.name;
    genresEl.appendChild(tag);
  });

  overviewEl.textContent = movie.overview || "Aucun synopsis disponible.";
}

/**
 * Affiche la modale et son overlay.
 */
function showModal() {
  modalEl.classList.remove("hidden");
  modalOverlayEl.classList.remove("hidden");
}

/**
 * Masque la modale et son overlay.
 */
function closeModal() {
  modalEl.classList.add("hidden");
  modalOverlayEl.classList.add("hidden");
}
