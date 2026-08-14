// ==========================================================================
// pagination.js — Pagination (Précédent / Suivant), partagée entre
// films populaires et résultats de recherche
// ==========================================================================

const prevBtn = document.getElementById("prev-page");
const nextBtn = document.getElementById("next-page");
const pageIndicatorEl = document.getElementById("page-indicator");

let currentPage = 1;
let totalPages = 1;
let pageLoader = null; // fonction(page) à appeler pour charger une page donnée

/**
 * Branche les événements des boutons Précédent / Suivant.
 * À appeler une seule fois, au démarrage de l'app.
 */
export function initPagination() {
  prevBtn.addEventListener("click", () => goToPage(currentPage - 1));
  nextBtn.addEventListener("click", () => goToPage(currentPage + 1));
}

/**
 * Définit quelle fonction doit être appelée pour charger une page.
 * Change selon le contexte actif : films populaires ou recherche.
 * @param {Function} loaderFn - fonction(page) => Promise
 */
export function setPageLoader(loaderFn) {
  pageLoader = loaderFn;
}

/**
 * Met à jour l'affichage de la pagination (indicateur + état des boutons).
 * À appeler après chaque chargement réussi (populaire ou recherche).
 * @param {number} page
 * @param {number} total
 */
export function updatePagination(page, total) {
  currentPage = page;
  totalPages = total;

  pageIndicatorEl.textContent = `Page ${currentPage} / ${totalPages}`;
  prevBtn.disabled = currentPage <= 1;
  nextBtn.disabled = currentPage >= totalPages;
}

/**
 * Demande le chargement d'une page donnée via le loader actif.
 * @param {number} page
 */
function goToPage(page) {
  if (!pageLoader) return;
  if (page < 1 || page > totalPages) return;

  pageLoader(page);
}
