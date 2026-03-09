// src/components/MovieList.jsx
import MovieItem from "./MovieItem";

export default function MovieList({
  movies,
  toggleWatched,
  deleteMovie,
  updateRating,
  updateGenre,
}) {
  if (movies.length === 0) {
    return <p className="text-center text-gray-500">Nu există filme.</p>;
  }

  return (
    <ul>
      {movies.map((movie) => (
        <MovieItem
          key={movie.id}
          movie={movie}
          toggleWatched={() => toggleWatched(movie.id)}
          deleteMovie={() => deleteMovie(movie.id)}
          updateRating={(rating) => updateRating(movie.id, rating)}
          updateGenre={(genre) => updateGenre(movie.id, genre)}
        />
      ))}
    </ul>
  );
}