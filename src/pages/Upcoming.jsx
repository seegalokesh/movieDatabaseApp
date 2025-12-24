import {useEffect, useState} from 'react'
import MovieCard from '../components/MovieCard'
import './App.css'

const upcomingMoviesURL =
  'https://api.themoviedb.org/3/movie/upcoming?api_key=YOUR_API_KEY'

function Upcoming() {
  const [movies, setMovies] = useState([])

  // Lifecycle: componentDidMount
  useEffect(() => {
    fetch(upcomingMoviesURL)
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

export default Upcoming
