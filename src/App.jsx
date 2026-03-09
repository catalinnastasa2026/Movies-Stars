// src/App.jsx

import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";

import Footer from "./components/Footer";

import MovieForm from "./components/MovieForm";

import MovieList from "./components/MovieList";

import FilterButtons from "./components/FilterButtons";

import TopFiveMovies from "./components/TopFiveMovies";

import Stats from "./components/Stats";

import { ToastContainer, toast } from "react-toastify";

import "react-toastify/dist/ReactToastify.css";



export default function App() {

  const [movies, setMovies] = useState([]);

  const [filter, setFilter] = useState("All");



  // Load movies from localStorage

  useEffect(() => {

    const stored = localStorage.getItem("movies");

    if (stored) setMovies(JSON.parse(stored));

  }, []);



  // Save movies to localStorage

  useEffect(() => {

    localStorage.setItem("movies", JSON.stringify(movies));

  }, [movies]);



  const addMovie = (movie) => {

    setMovies([...movies, movie]);

    toast.success("Film adăugat!");

  };



  const deleteMovie = (id) => {

    setMovies(movies.filter((m) => m.id !== id));

    toast.info("Film șters!");

  };



  const toggleWatched = (id) => {

    setMovies(

      movies.map((m) =>

        m.id === id ? { ...m, watched: !m.watched } : m

      )

    );

  };



  const updateRating = (id, rating) => {

    setMovies(

      movies.map((m) => (m.id === id ? { ...m, rating } : m))

    );

  };



  const updateGenre = (id, genre) => {

    setMovies(

      movies.map((m) => (m.id === id ? { ...m, genre } : m))

    );

  };



  // Filter movies

  const filteredMovies = movies.filter((m) => {

    if (filter === "Watched") return m.watched;

    if (filter === "Unwatched") return !m.watched;

    return true;

  });



  return (

    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 flex flex-col">

      <Navbar title="Movie Watchlist PRO" />



      <main className="p-6 flex-1 max-w-2xl mx-auto w-full">



        {/* Add movie form */}

        <MovieForm addMovie={addMovie} />



        {/* Filter buttons */}

        <FilterButtons filter={filter} setFilter={setFilter} />



        {/* Movie statistics */}

        <Stats movies={movies} />



        {/* Top 5 movies */}

        <TopFiveMovies movies={movies} />



        {/* Movie list */}

        <MovieList

          movies={filteredMovies}

          toggleWatched={toggleWatched}

          deleteMovie={deleteMovie}

          updateRating={updateRating}

          updateGenre={updateGenre}

        />



      </main>



      <Footer year={2026} />



      {/* Toast notifications */}

      <ToastContainer position="top-right" autoClose={2000} />

    </div>

  );

}