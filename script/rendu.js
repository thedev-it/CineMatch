// ==========================================================================
// rendu.js — Affichage dynamique (DOM)
// ==========================================================================

const loaderEl = document.getElementById("loader");
const errorEl = document.getElementById("error-message");
const gridEl = document.getElementById("movies-grid");

const PLACEHOLDER_IMAGE =
  "https://via.placeholder.com/500x750/1e293b/94a3b8?text=Pas+d%27affiche";

/**
 * Affiche le loader et masque le reste.
 */
export function showloader() {
  loaderEl.classList.remove("hidden");
  errorEl.classList.add("hidden");
}

/**
 * Masque le loader.
 */
export function hideloader() {
  loaderEl.classList.add("hidden");
}

/**
 * Affiche le message d'erreur.
 */
export function showError() {
  errorEl.classList.remove("hidden");
}

/**
 * Masque le message d'erreur.
 */
export function hideError() {
  errorEl.classList.add("hidden");
}

/**
 * Génère et injecte les cartes films dans la grille.
 * @param {Array} movies - tableau de films à afficher
 */
export function showMovies(movies) {
  gridEl.innerHTML = "";

  if (!movies || movies.length === 0) {
    const emptyMsg = document.createElement("p");
    emptyMsg.textContent = "Aucun film trouvé.";
    gridEl.appendChild(emptyMsg);
    return;
  }

  movies.forEach((movie) => {
    const card = createMovieCard(movie);
    gridEl.appendChild(card);
  });
}

/**
 * Détermine la classe CSS de couleur selon la note du film.
 * @param {number} voteAverage - note TMDB (sur 10)
 * @returns {string} nom de la classe CSS
 */
export function getRatingClass(voteAverage) {
  if (voteAverage > 7) return "rating-good";
  if (voteAverage >= 5) return "rating-medium";
  return "rating-bad";
}

/**
 * Construit l'élément DOM d'une carte film.
 * @param {Object} movie
 * @returns {HTMLElement}
 */
function createMovieCard(movie) {
  const card = document.createElement("article");
  card.className = "movie-card";
  card.dataset.id = movie.id;

  const img = document.createElement("img");
  img.className = "movie-poster";
  img.src = movie.posterUrl || PLACEHOLDER_IMAGE;
  img.alt = movie.title;
  img.loading = "lazy";

  const body = document.createElement("div");
  body.className = "movie-card-body";

  const title = document.createElement("h3");
  title.className = "movie-title";
  title.textContent = movie.title;

  const date = document.createElement("p");
  date.className = "movie-date";
  date.textContent = movie.release_date
    ? formatDate(movie.release_date)
    : "Date inconnue";

  const rating = document.createElement("span");
  rating.className = `movie-rating ${getRatingClass(movie.vote_average)}`;
  rating.textContent = `★ ${movie.vote_average.toFixed(1)}`;

  body.append(title, date, rating);
  card.append(img, body);

  return card;
}

/**
 * Formate une date "YYYY-MM-DD" en "JJ/MM/AAAA".
 * @param {string} isoDate
 * @returns {string}
 */
export function formatDate(isoDate) {
  const [year, month, day] = isoDate.split("-");
  return `${day}/${month}/${year}`;
}
