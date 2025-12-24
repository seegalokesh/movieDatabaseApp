import {useEffect, useState} from 'react'
import MovieCard from '../components/MovieCard'
import './App.css'

const getPopularMoviesURL =
  'https://api.themoviedb.org/3/movie/popular?api_key=YOUR_API_KEY'

function Popular({searchResults}) {
  const [movies, setMovies] = useState([])

  // Lifecycle: componentDidMount
  useEffect(() => {
    fetch(getPopularMoviesURL)
      .then(res => res.json())
      .then(data => setMovies(data.results))
  }, [])

  const list = searchResults.length > 0 ? searchResults : movies

  return (
    <div>
      {list.map(movie => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  )
}

export default Popular
