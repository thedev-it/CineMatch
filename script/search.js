// ==========================================================================
// search.js — Barre de recherche (instantanée, sans debounce) + pagination
// ==========================================================================

import { searchMovies } from "./api.js";
import {
  showloader,
  hideloader,
  showError,
  hideError,
  showMovies,
} from "./rendu.js";
import { setPageLoader, updatePagination } from "./pagination.js";

const searchInputEl = document.getElementById("search-input");
const sectionTitleEl = document.getElementById("movies-section-title");

let currentQuery = "";
let onClearSearch = null; // callback appelé quand le champ recherche est vidé

/**
 * Point d'entrée : à appeler une seule fois au démarrage.
 * @param {Function} clearCallback - fonction appelée quand la recherche est vidée
 */
export function initSearch(clearCallback) {
  onClearSearch = clearCallback;

  searchInputEl.addEventListener("input", async (e) => {
    const query = e.target.value.trim();
    currentQuery = query;

    if (query === "") {
      sectionTitleEl.textContent = "Films populaires";
      onClearSearch();
      return;
    }

    setPageLoader((page) => runSearch(query, page)); // Précédent/Suivant rechercheront cette même requête
    await runSearch(query, 1);
  });
}

/**
 * Lance la recherche sur l'API pour une page donnée et met à jour l'affichage.
 * @param {string} query
 * @param {number} page
 */
async function runSearch(query, page) {
  showloader();
  hideError();

  try {
    const { movies, totalPages } = await searchMovies(query, page);
    sectionTitleEl.textContent = `Résultats pour "${query}"`;
    showMovies(movies);
    updatePagination(page, totalPages);
  } catch (error) {
    console.error(error);
    showError();
  } finally {
    hideloader();
  }
}
