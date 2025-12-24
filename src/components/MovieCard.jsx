const MovieCard = ({movie}) => {
  return (
    <div>
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
      />
      <p>{movie.title}</p>
      <p>{movie.vote_average}</p>
      <button>View Details</button>
    </div>
  )
}

export default MovieCard
