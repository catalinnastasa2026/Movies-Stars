// src/components/MovieItem.jsx

import { useState } from "react";



export default function MovieItem({

movie,

toggleWatched,

remove,

edit,

updateRating,

updateGenre

}) {



const [isEditing, setIsEditing] = useState(false);

const [text, setText] = useState(movie.title);



const genres = ["Horror", "Comedy", "Action", "Drama", "Sci-Fi", "Romance"];



const saveEdit = () => {

if (text.trim() !== "") {

edit(text);

}

setIsEditing(false);

};



return (

<li className="flex flex-col md:flex-row justify-between items-center border p-2 mb-2 rounded bg-white dark:bg-gray-800">



<div className="flex items-center gap-3">



<input

type="checkbox"

checked={movie.watched}

onChange={toggleWatched}

/>



{isEditing ? (

<input

value={text}

onChange={(e) => setText(e.target.value)}

onBlur={saveEdit}

onKeyDown={(e) => {

if (e.key === "Enter") saveEdit();

}}

className="border p-1 rounded"

/>

) : (

<span className={movie.watched ? "line-through text-gray-400" : ""}>

{movie.title}

</span>

)}



</div>



<div className="flex gap-2 items-center">



<button

onClick={() => setIsEditing(!isEditing)}

className="text-blue-500"

>

Edit

</button>



<button

onClick={remove}

className="text-red-500"

>

Delete

</button>



<select

value={movie.genre}

onChange={(e) => updateGenre(e.target.value)}

className="border p-1 rounded"

>

{genres.map((g) => (

<option key={g}>{g}</option>

))}

</select>



<input

type="number"

min="1"

max="10"

value={movie.rating}

onChange={(e) => updateRating(Number(e.target.value))}

className="w-16 border p-1 rounded"

/>



</div>



</li>

);

}