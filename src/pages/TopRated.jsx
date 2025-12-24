import {useEffect, useState} from 'react'
import MovieCard from '../components/MovieCard'
import './App.css'

const topRatedMoviesURL =
  'https://api.themoviedb.org/3/movie/top_rated?api_key=YOUR_API_KEY'

function TopRated() {
  const [movies, setMovies] = useState([])

  // Lifecycle: componentDidMount
  useEffect(() => {
    fetch(topRatedMoviesURL)
      .then(res => res.json())
      .then(data => setMovies(data.results))
  }, [])

  return (
    <div>
      {movies.map(movie => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  )
}

export default TopRated
