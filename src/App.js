import {useEffect, useState} from 'react'
import MovieCard from './components/MovieCard'

export const getPopularMoviesURL =
  'https://api.themoviedb.org/3/movie/popular?api_key=YOUR_API_KEY'

export const topRatedMoviesURL =
  'https://api.themoviedb.org/3/movie/top_rated?api_key=YOUR_API_KEY'

export const upcomingMoviesURL =
  'https://api.themoviedb.org/3/movie/upcoming?api_key=YOUR_API_KEY'

const App = () => {
  const [activeTab, setActiveTab] = useState('Popular')
  const [popularMovies, setPopularMovies] = useState([])
  const [topRatedMovies, setTopRatedMovies] = useState([])
  const [upcomingMovies, setUpcomingMovies] = useState([])
  const [searchInput, setSearchInput] = useState('')
  const [searchMovies, setSearchMovies] = useState([])

  // ✅ async/await (NO .then)
  useEffect(() => {
    const fetchMovies = async () => {
      const popularResponse = await fetch(getPopularMoviesURL)
      const popularData = await popularResponse.json()
      setPopularMovies(popularData.results)

      const topRatedResponse = await fetch(topRatedMoviesURL)
      const topRatedData = await topRatedResponse.json()
      setTopRatedMovies(topRatedData.results)

      const upcomingResponse = await fetch(upcomingMoviesURL)
      const upcomingData = await upcomingResponse.json()
      setUpcomingMovies(upcomingData.results)
    }

    fetchMovies()
  }, [])

  const onSearch = async () => {
    const response = await fetch(
      `https://api.themoviedb.org/3/search/movie?api_key=YOUR_API_KEY&query=${searchInput}`,
    )
    const data = await response.json()
    setSearchMovies(data.results)
    setActiveTab('Search')
  }

  const getMovies = () => {
    if (activeTab === 'Popular') return popularMovies
    if (activeTab === 'Top Rated') return topRatedMovies
    if (activeTab === 'Upcoming') return upcomingMovies
    return searchMovies
  }

  return (
    <div>
      {/* ✅ MUST ALWAYS RENDER */}
      <h1>movieDB</h1>

      <h2 onClick={() => setActiveTab('Popular')}>Popular</h2>
      <h2 onClick={() => setActiveTab('Top Rated')}>Top Rated</h2>
      <h2 onClick={() => setActiveTab('Upcoming')}>Upcoming</h2>

      <input
        type="search"
        value={searchInput}
        onChange={e => setSearchInput(e.target.value)}
      />

      <button onClick={onSearch}>Search</button>

      {getMovies().map(movie => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  )
}

export default App
