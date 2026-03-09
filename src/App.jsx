// src/App.jsx
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import MovieItem from "./components/MovieItem";
import FilterButtons from "./components/FilterButtons";
import TopFiveMovies from "./components/TopFiveMovies";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function App() {
  const [movies, setMovies] = useState(() => {
    const saved = localStorage.getItem("movies");
    return saved ? JSON.parse(saved) : [];
  });
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Low");
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    localStorage.setItem("movies", JSON.stringify(movies));
  }, [movies]);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") setDarkMode(true);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const addMovie = () => {
    if (!title) return;
    setMovies([
      ...movies,
      { title, watched: false, priority, rating: 0, genre: "Comedy" },
    ]);
    setTitle("");
    setPriority("Low");
  };

  const deleteMovie = (index) => {
    setMovies(movies.filter((_, i) => i !== index));
  };

  const toggleWatched = (index) => {
    setMovies(
      movies.map((m, i) => {
        if (i === index) {
          if (!m.watched) toast.success(`Ai vizionat: "${m.title}" ✅`);
          return { ...m, watched: !m.watched };
        }
        return m;
      })
    );
  };

  const editMovie = (index, newTitle) => {
    const updated = [...movies];
    updated[index].title = newTitle;
    setMovies(updated);
  };

  const updateRating = (index, rating) => {
    const updated = [...movies];
    updated[index].rating = rating;
    setMovies(updated);
  };

  const updateGenre = (index, genre) => {
    const updated = [...movies];
    updated[index].genre = genre;
    setMovies(updated);
  };

  const filteredMovies = movies
    .filter((m) => {
      if (filter === "Watched") return m.watched;
      if (filter === "Unwatched") return !m.watched;
      return true;
    })
    .filter((m) => m.title.toLowerCase().includes(search.toLowerCase()));

  const sortedMovies = filteredMovies.sort((a, b) => {
    const order = { High: 1, Medium: 2, Low: 3 };
    return order[a.priority] - order[b.priority];
  });

  const handleDragEnd = (result) => {
    if (!result.destination) return;
    const items = Array.from(movies);
    const [reordered] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reordered);
    setMovies(items);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <Navbar title="Movie Watchlist PRO">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="px-3 py-1 rounded bg-blue-500 text-white hover:bg-blue-600"
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </Navbar>

      <main className="flex-1 p-6 max-w-xl mx-auto w-full">
        <h1 className="text-3xl font-bold mb-2">Movie Watchlist PRO</h1>

        {/* Top 5 Filme */}
        <TopFiveMovies movies={movies} />

        {/* Search */}
        <input
          type="text"
          placeholder="Caută film..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-2 mb-4 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
        />

        {/* Add Movie */}
        <div className="flex mb-4">
          <input
            type="text"
            placeholder="Adaugă un film..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") addMovie(); }}
            className="p-2 border rounded mr-2 flex-1 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
          />
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="border p-1 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 mr-2"
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
          <button
            onClick={addMovie}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Adaugă
          </button>
        </div>

        {/* Filter Buttons */}
        <FilterButtons filter={filter} setFilter={setFilter} />

        {/* Drag & Drop */}
        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId="movies">
            {(provided) => (
              <ul {...provided.droppableProps} ref={provided.innerRef}>
                {sortedMovies.map((m, index) => (
                  <Draggable key={index} draggableId={String(index)} index={index}>
                    {(provided) => (
                      <li
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                      >
                        <MovieItem
                          movie={m}
                          toggleWatched={() => toggleWatched(index)}
                          remove={() => deleteMovie(index)}
                          edit={(newTitle) => editMovie(index, newTitle)}
                          updateRating={(rating) => updateRating(index, rating)}
                          updateGenre={(genre) => updateGenre(index, genre)}
                        />
                      </li>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </ul>
            )}
          </Droppable>
        </DragDropContext>
      </main>

      <Footer year={2026} />

      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
}