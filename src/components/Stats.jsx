function Stats({ movies }) {
  const total = movies.length;

  const average =
    movies.length > 0
      ? (
          movies.reduce((sum, movie) => sum + Number(movie.rating), 0) /
          movies.length
        ).toFixed(1)
      : 0;

  const topMovie =
    movies.length > 0
      ? movies.reduce((prev, current) =>
          prev.rating > current.rating ? prev : current
        )
      : null;

  return (
    <div style={{ marginBottom: "20px" }}>
      <h3>📊 Movie Statistics</h3>

      <p>Total Movies: {total}</p>

      <p>Average Rating: {average}</p>

      {topMovie && (
        <p>
          Top Movie: <strong>{topMovie.title}</strong> ⭐{topMovie.rating}
        </p>
      )}
    </div>
  );
}

export default Stats;