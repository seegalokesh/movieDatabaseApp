import axios from 'axios'

const API_KEY = 'YOUR_API_KEY'
const BASE_URL = 'https://api.themoviedb.org/3'

export const fetchPopular = page =>
  axios.get(`${BASE_URL}/movie/popular`, {
    params: {api_key: API_KEY, page},
  })

export const fetchTopRated = page =>
  axios.get(`${BASE_URL}/movie/top_rated`, {
    params: {api_key: API_KEY, page},
  })

export const fetchUpcoming = page =>
  axios.get(`${BASE_URL}/movie/upcoming`, {
    params: {api_key: API_KEY, page},
  })

export const fetchMovieDetails = id =>
  axios.get(`${BASE_URL}/movie/${id}`, {
    params: {api_key: API_KEY},
  })

export const fetchMovieCast = id =>
  axios.get(`${BASE_URL}/movie/${id}/credits`, {
    params: {api_key: API_KEY},
  })

export const searchMovies = (query, page) =>
  axios.get(`${BASE_URL}/search/movie`, {
    params: {api_key: API_KEY, query, page},
  })
