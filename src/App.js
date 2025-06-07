import React,{useState} from "react";

const movies = [
   "Inception",
  "The Dark Knight",
  "Interstellar",
  "Tenet",
  "Memento",
  "The Prestige",
  "Dunkirk",
  "Oppenheimer",
  "Batman Begins"
];

function App(){
  const [searchTerm,setSearchTerm] = useState("");
  const filteredMovies = movies.filter(movie =>
    movie.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return(
    <div style={{ padding:"20px"}}>
      <h2>🎬 Movie Search</h2>
       <input type="text"
        placeholder="Search movies..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ padding: "8px", width: "250px" }}/>
        <ul>
        {filteredMovies.length > 0 ? (
          filteredMovies.map((movie, index) => (
            <li key={index}>{movie}</li>
          ))
        ) : (
          <li>No movies found</li>
        )}
      </ul>
    </div>
  )
}

export default App;
