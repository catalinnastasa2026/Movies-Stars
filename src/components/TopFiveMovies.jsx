// src/components/TopFiveMovies.jsx

export default function TopFiveMovies({ movies }) {

  const top5 = [...movies]
    .sort((a, b) => (b.rating || 0) - (a.rating || 0))
    .slice(0, 5);

  if (top5.length === 0) {
    return null;
  }

  return (
    <div className="mb-6">

      <h2 className="text-xl font-bold mb-2">
        Top 5 Filme
      </h2>

      <ol className="list-decimal pl-5">

        {top5.map((movie, index) => (
          <li key={index} className="mb-1">

            {movie.title} ({movie.rating}/10)

          </li>
        ))}

      </ol>

    </div>
  );
}