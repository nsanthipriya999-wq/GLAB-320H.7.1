
import { useState, useEffect } from "react";
/*import logo from "./logo.svg";*/
import "./App.css";

// Import our components
import MovieDisplay from "./components/MovieDisplay";
import Form from "./components/Form";
const API_KEY = import.meta.env.VITE_API_KEY;
export default function App() {
 

  // State to hold movie data
  const [movie, setMovie] = useState(null);

  const getMovie = async (searchTerm) => {
    try{
    const response = await fetch(
      `http://www.omdbapi.com/?apikey=${API_KEY}&t=${searchTerm}`
    );
    const data = await response.json();
    setMovie(data);
  }catch(e){
    console.error(e);
  }
    
  };
// grabs a random movie on each page refresh, rather than always starting with "Clueless."
const moovies=["inception","bahubali","titanic","toystory","Avatar"]
                     

  // This will run on the first render but not on subsquent renders
  useEffect(() => {
    const randomMovie= moovies[Math.floor(Math.random()*moovies.length)];
    
    getMovie(randomMovie);
  }, []);

  return (
    <div className="App">
      <Form moviesearch={getMovie} />
      <MovieDisplay movie={movie} />
    </div>
  );
}