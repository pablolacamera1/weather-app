import { useState } from 'react'
import SearchBar from '../components/SearchBar'
import WeatherCard from '../components/WeatherCard'
import Forecast from '../components/Forecast'
import { useNavigate } from 'react-router-dom'
import Footer from '../components/Footer'



function Home() {
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [forecast, setForecast] = useState(null)
  const [favorites, setFavorites] = useState(() => {
  const saved = localStorage.getItem('favorites')
  return saved ? JSON.parse(saved) : []
})
const navigate = useNavigate()

async function fetchWeather(city) {
  setLoading(true)
  setError(null)
  try {
    const API_KEY = import.meta.env.VITE_API_KEY
    const [weatherRes, forecastRes] = await Promise.all([
      fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric&lang=es`),
      fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric&lang=es`)
    ])
    if (!weatherRes.ok) throw new Error('Ciudad no encontrada')
    const weatherData = await weatherRes.json()
    const forecastData = await forecastRes.json()
    
    
    setWeather(weatherData)
    setForecast(forecastData)
  } catch (err) {
    setError(err.message)
  } finally {
    setLoading(false)
  }
}

function addFavorite() {
  if (!weather) return
  if (favorites.includes(weather.name)) return
  const newFavorites = [...favorites, weather.name]
  setFavorites(newFavorites)
  localStorage.setItem('favorites', JSON.stringify(newFavorites))
}

  return (
  <div style={{minHeight: '100vh', background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)', padding: '2rem'}}>
    <div style={{maxWidth: '480px', margin: '0 auto'}}>
      
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem'}}>
        <h1 style={{color: '#f8fafc', fontSize: '22px', fontWeight: '500', margin: 0}}>Weather App</h1>
        <button
          onClick={() => navigate('/favorites')}
          style={{background: 'rgba(255,255,255,0.1)', border: '0.5px solid rgba(255,255,255,0.2)', color: '#cbd5e1', padding: '8px 16px', borderRadius: '20px', fontSize: '13px', cursor: 'pointer'}}
        >
          ★ Favoritos
        </button>
      </div>

      <SearchBar onSearch={fetchWeather} />
      {loading && <p style={{color: '#94a3b8', textAlign: 'center', marginTop: '2rem'}}>Cargando...</p>}
      {error && <p style={{color: '#fca5a5', textAlign: 'center', marginTop: '2rem'}}>{error}</p>}
      {weather && <WeatherCard weather={weather} />}
      {weather && (
        <button
          onClick={addFavorite}
          style={{width: '100%', background: 'rgba(59,130,246,0.15)', border: '0.5px solid rgba(59,130,246,0.3)', color: '#93c5fd', padding: '12px', borderRadius: '12px', fontSize: '14px', cursor: 'pointer', marginTop: '0.75rem'}}
        >
          {favorites.includes(weather.name) ? '★ Ya está en favoritos' : '☆ Agregar a favoritos'}
        </button>
      )}
      {forecast && <Forecast forecast={forecast} />}
      <Footer />

    </div>
  </div>
)


}






export default Home