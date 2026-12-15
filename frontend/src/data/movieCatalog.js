import latestMovieCatalogData from "./movieCatalogData";
import mcuShows from "./mcuShows";

const localMovieCatalog = latestMovieCatalogData.map((movie) => ({
  ...movie,
  _id: movie._id || `local-${movie.watchOrder}`,
  isLocal: true,
}));

export default localMovieCatalog;

export const latestCatalogMovies = localMovieCatalog;

export const allShows = mcuShows;

export function getLocalMovieById(id) {
  return (
    localMovieCatalog.find((movie) => movie._id === id) ||
    mcuShows.find((show) => show._id === id) ||
    null
  );
}

export function getLocalRelatedMovies(movie) {
  if (movie.type === "show") {
    const index = mcuShows.findIndex((show) => show._id === movie._id);
    return mcuShows
      .filter((show, i) => i !== index && Math.abs(i - index) <= 2)
      .slice(0, 3);
  }

  return localMovieCatalog
    .filter(
      (candidateMovie) =>
        candidateMovie.watchOrder !== movie.watchOrder &&
        candidateMovie.watchOrder >= movie.watchOrder - 2 &&
        candidateMovie.watchOrder <= movie.watchOrder + 2
    )
    .slice(0, 3);
}
