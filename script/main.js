// ==========================================================================
// main.js — Point d'entrée : orchestration du chargement initial
// ==========================================================================

import { getPopularMovies } from "./api.js";
import {
  showloader,
  hideloader,
  showError,
  hideError,
  showMovies,
} from "./rendu.js";
import { initSearch } from "./search.js";
import {
  initPagination,
  setPageLoader,
  updatePagination,
} from "./pagination.js";
import { initModal } from "./modal.js";

let allMovies = []; // stocke les films actuellement chargés

/**
 * Charge une page de films populaires depuis l'API et met à jour l'UI.
 * @param {number} page
 */
async function loadPopularMovies(page = 1) {
  showloader();
  hideError();

  try {
    const { movies, totalPages } = await getPopularMovies(page);
    allMovies = movies;
    showMovies(allMovies);
    updatePagination(page, totalPages);
    setPageLoader(loadPopularMovies); // le bouton Suivant/Précédent rechargera des films populaires
  } catch (error) {
    console.error(error);
    showError();
  } finally {
    hideloader();
  }
}

// Bouton "Réessayer" en cas d'erreur
document
  .getElementById("retry-btn")
  .addEventListener("click", () => loadPopularMovies(1));

// Pagination : branchement des boutons (une seule fois)
initPagination();

// Recherche : quand le champ est vidé, on revient aux films populaires, page 1
initSearch(() => loadPopularMovies(1));

// Modale de détails : branchement du clic sur les cartes (une seule fois)
initModal();

// Lancement initial au chargement de la page
loadPopularMovies(1);
