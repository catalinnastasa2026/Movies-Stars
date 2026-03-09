// src/components/MovieForm.jsx

import { useState } from "react";

import { v4 as uuidv4 } from "uuid";



export default function MovieForm({ addMovie }) {

  const [title, setTitle] = useState("");

  const [genre, setGenre] = useState("Horror");

  const [rating, setRating] = useState(5);



  const genres = ["Horror", "Comedy", "Action", "Drama", "Sci-Fi", "Romance"];



  const handleSubmit = (e) => {

    e.preventDefault();

    if (title.trim() === "") return;



    addMovie({

      id: uuidv4(),

      title: title.trim(),

      genre,

      rating,

      watched: false,

    });



    setTitle("");

    setGenre("Horror");

    setRating(5);

  };



  return (

    <form onSubmit={handleSubmit} className="flex flex-col mb-4 gap-2">

      <input

        type="text"

        placeholder="Numele filmului..."

        value={title}

        onChange={(e) => setTitle(e.target.value)}

        className="p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"

      />



      <div className="flex gap-2">

        <select

          value={genre}

          onChange={(e) => setGenre(e.target.value)}

          className="border p-2 rounded flex-1"

        >

          {genres.map((g) => (

            <option key={g}>{g}</option>

          ))}

        </select>



        <input

          type="number"

          min="1"

          max="10"

          value={rating}

          onChange={(e) => setRating(Number(e.target.value))}

          className="w-20 border p-2 rounded"

        />

      </div>



      <button

        type="submit"

        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 mt-2"

      >

        Adaugă Film

      </button>

    </form>)
}