import {useEffect, useState} from 'react'
import {useParams} from 'react-router-dom'
import {fetchMovieDetails, fetchMovieCast} from '../services/api'
import './App.css'

function MovieDetails() {
  const {id} = useParams()
  const [movie, setMovie] = useState({})
  const [cast, setCast] = useState([])

  useEffect(() => {
    fetchMovieDetails(id).then(res => setMovie(res.data))
    fetchMovieCast(id).then(res => setCast(res.data.cast))
  }, [id])

  return (
    <div className="details-page">
      <h2>{movie.title}</h2>
      <p>{movie.overview}</p>

      <h3>Cast</h3>
      <div className="cast-grid">
        {cast.map(actor => (
          <div key={actor.id}>
            <p>{actor.original_name}</p>
            <small>{actor.character}</small>
          </div>
        ))}
      </div>
    </div>
  )
}

export default MovieDetails
