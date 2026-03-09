// src/components/MovieItem.jsx
import { FaStar } from "react-icons/fa";

export default function MovieItem({
  movie,
  toggleWatched,
  deleteMovie,
  updateRating,
  updateGenre,
}) {
  const genres = ["Horror", "Comedy", "Action", "Drama", "Sci-Fi", "Romance"];

  return (
    <li className="flex flex-col md:flex-row justify-between items-start md:items-center border p-3 mb-2 rounded bg-white dark:bg-gray-800">
      
      {/* Title + Watched */}
      <div className="flex items-center gap-2">
        <input type="checkbox" checked={movie.watched} onChange={toggleWatched} />
        <span className={movie.watched ? "line-through text-gray-400" : ""}>
          {movie.title}
        </span>
      </div>

      {/* Genre + Rating + Delete */}
      <div className="flex gap-2 items-center mt-2 md:mt-0">

        <select
          value={movie.genre}
          onChange={(e) => updateGenre(e.target.value)}
          className="border p-1 rounded"
        >
          {genres.map((g) => (
            <option key={g}>{g}</option>
          ))}
        </select>

        <div className="flex items-center">
          {[...Array(movie.rating)].map((_, i) => (
            <FaStar key={i} color="gold" />
          ))}
        </div>

        <button
          onClick={deleteMovie}
          className="text-red-500 px-2 py-1 border rounded hover:bg-red-100"
        >
          Delete
        </button>
      </div>
    </li>
  );
}