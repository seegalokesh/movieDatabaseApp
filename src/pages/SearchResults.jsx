import {useEffect, useState} from 'react'
import {useParams} from 'react-router-dom'
import {searchMovies} from '../services/api'
import MovieCard from '../components/MovieCard'
import Pagination from '../components/Pagination'
import './App.css'

function SearchResults() {
  const {query} = useParams()
  const [movies, setMovies] = useState([])
  const [page, setPage] = useState(1)

  // Lifecycle: componentDidMount + componentDidUpdate
  useEffect(() => {
    searchMovies(query, page).then(res => {
      setMovies(res.data.results)
    })
  }, [query, page])

  return (
    <div className="page-container">
      <h2>Search Results for "{query}"</h2>

      {movies.length === 0 ? (
        <p>No movies found</p>
      ) : (
        <div className="movies-grid">
          {movies.map(movie => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}

      <Pagination page={page} setPage={setPage} />
    </div>
  )
}

export default SearchResults
