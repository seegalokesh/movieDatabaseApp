import {useEffect, useState} from 'react'

const getPopularMoviesURL = 'https://apis.ccbp.in/movies-app/popular-movies'
const topRatedMoviesURL = 'https://apis.ccbp.in/movies-app/top-rated-movies'
const upcomingMoviesURL = 'https://apis.ccbp.in/movies-app/upcoming-movies'
const searchMoviesURL = 'https://apis.ccbp.in/movies-app/movies-search?search='

const Home = () => {
  const [activeTab, setActiveTab] = useState('POPULAR')
  const [moviesList, setMoviesList] = useState([])
  const [searchInput, setSearchInput] = useState('')

  useEffect(() => {
    fetchMovies()
    // eslint-disable-next-line
  }, [activeTab])

  const fetchMovies = async () => {
    let url = getPopularMoviesURL

    if (activeTab === 'TOP_RATED') {
      url = topRatedMoviesURL
    } else if (activeTab === 'UPCOMING') {
      url = upcomingMoviesURL
    }

    const response = await fetch(url)
    const data = await response.json()
    setMoviesList(data.results)
  }

  const onClickSearch = async () => {
    const response = await fetch(`${searchMoviesURL}${searchInput}`)
    const data = await response.json()
    setMoviesList(data.results)
  }

  return (
    <div>
      {/* HEADER */}
      <h1>movieDB</h1>

      {/* SEARCH (MUST ALWAYS RENDER) */}
      <input
        type="text"
        placeholder="Search"
        aria-label="Search"
        value={searchInput}
        onChange={e => setSearchInput(e.target.value)}
      />
      <button type="button" onClick={onClickSearch}>
        Search
      </button>

      {/* TABS */}
      <h1 onClick={() => setActiveTab('POPULAR')}>Popular</h1>
      <h1 onClick={() => setActiveTab('TOP_RATED')}>Top Rated</h1>
      <h1 onClick={() => setActiveTab('UPCOMING')}>Upcoming</h1>

      {/* MOVIES */}
      <ul>
        {moviesList.map(movie => (
          <li key={movie.id}>
            <img src={movie.poster_path} alt={movie.title} />
            <p>{movie.title}</p>
            <p>{movie.vote_average}</p>
            <button type="button">View Details</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Home
