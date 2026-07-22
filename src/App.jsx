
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

  // This will run on the first render but not on subsquent renders
  useEffect(() => {
    getMovie("Clueless");
  }, []);

  return (
    <div className="App">
      <Form moviesearch={getMovie} />
      <MovieDisplay movie={movie} />
    </div>
  );
}