// ==========================================================================
// api.js — Connexion à l'API TMDB
// ==========================================================================

const API_KEY = "1f1e06d25e70d0393b970d77bb4d112d";
const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

/**
 * Ajoute l'URL complète du poster à chaque film d'un tableau.
 * @param {Array} movies
 * @returns {Array}
 */
function withPosterUrl(movies) {
  return movies.map((movie) => ({
    ...movie,
    posterUrl: movie.poster_path
      ? `${IMAGE_BASE_URL}${movie.poster_path}`
      : null, // certains films n'ont pas d'affiche
  }));
}

/**
 * Récupère la liste des films populaires pour une page donnée.
 * @param {number} page
 * @returns {Promise<{movies: Array, totalPages: number}>}
 * @throws {Error} si la requête échoue
 */
export async function getPopularMovies(page = 1) {
  try {
    const response = await fetch(
      `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=fr-FR&page=${page}`,
    );

    if (!response.ok) {
      throw new Error(`Erreur HTTP ${response.status}`);
    }

    const data = await response.json();
    return {
      movies: withPosterUrl(data.results),
      totalPages: data.total_pages,
    };
  } catch (error) {
    console.error("getPopularMovies a échoué :", error);
    throw new Error("Impossible de récupérer les films populaires.");
  }
}

/**
 * Recherche des films selon un texte donné, pour une page donnée.
 * @param {string} query - texte recherché
 * @param {number} page
 * @returns {Promise<{movies: Array, totalPages: number}>}
 * @throws {Error} si la requête échoue
 */
export async function searchMovies(query, page = 1) {
  try {
    const response = await fetch(
      `${BASE_URL}/search/movie?api_key=${API_KEY}&language=fr-FR&query=${encodeURIComponent(query)}&page=${page}`,
    );

    if (!response.ok) {
      throw new Error(`Erreur HTTP ${response.status}`);
    }

    const data = await response.json();
    return {
      movies: withPosterUrl(data.results),
      totalPages: data.total_pages,
    };
  } catch (error) {
    console.error("searchMovies a échoué :", error);
    throw new Error("Impossible d'effectuer la recherche.");
  }
}

/**
 * Récupère les détails complets d'un film (synopsis, genres, etc.).
 * @param {number} movieId
 * @returns {Promise<Object>} détails du film
 * @throws {Error} si la requête échoue
 */
export async function getMovieDetails(movieId) {
  try {
    const response = await fetch(
      `${BASE_URL}/movie/${movieId}?api_key=${API_KEY}&language=fr-FR`,
    );

    if (!response.ok) {
      throw new Error(`Erreur HTTP ${response.status}`);
    }

    const data = await response.json();
    return withPosterUrl([data])[0];
  } catch (error) {
    console.error("getMovieDetails a échoué :", error);
    throw new Error("Impossible de récupérer les détails du film.");
  }
}
