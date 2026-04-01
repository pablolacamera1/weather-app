import { useState, useRef } from 'react'

function SearchBar({ onSearch }) {
  const [city, setCity] = useState('')
  const [suggestions, setSuggestions] = useState([])

  const API_KEY = '9b3766950ad11e92c84928705f132875'
  const timeoutRef = useRef(null)

  function handleInput(e) {
    const value = e.target.value
    setCity(value)

    // debounce
    clearTimeout(timeoutRef.current)

    timeoutRef.current = setTimeout(async () => {
      if (value.length < 2) {
        setSuggestions([])
        return
      }

      try {
        const res = await fetch(
          `https://api.openweathermap.org/geo/1.0/direct?q=${value}&limit=5&appid=${API_KEY}`
        )
        const data = await res.json()
        setSuggestions(data)
      } catch (err) {
        console.error(err)
      }
    }, 300)
  }

  function handleSelect(cityObj) {
    setCity(cityObj.name)
    setSuggestions([])
    onSearch(cityObj.name)
  }

  function handleSubmit() {
    if (city.trim() === '') return
    onSearch(city)
    setSuggestions([])
    setCity('')
  }

  return (
    <div className="search-container">
      
      <div style={{ display: 'flex', gap: '8px' }}>
        <input
          type="text"
          placeholder="Buscá una ciudad..."
          value={city}
          onChange={handleInput}
          onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
          className="search-input"
          style={{
            flex: 1,
            background: 'rgba(255,255,255,0.08)',
            border: '0.5px solid rgba(255,255,255,0.15)',
            color: '#f8fafc',
            padding: '12px 16px',
            borderRadius: '12px',
            fontSize: '15px',
            outline: 'none'
          }}
        />

        <button
          onClick={handleSubmit}
          style={{
            background: '#3b82f6',
            border: 'none',
            color: 'white',
            padding: '12px 20px',
            borderRadius: '12px',
            fontSize: '15px',
            fontWeight: '500',
            cursor: 'pointer'
          }}
        >
          Buscar
        </button>
      </div>

      {suggestions.length > 0 && (
        <ul className="suggestions">
          {suggestions.map((sug, i) => (
            <li
              key={i}
              className="suggestion-item"
              onClick={() => handleSelect(sug)}
            >
              {sug.name}
              {sug.state ? `, ${sug.state}` : ''}, {sug.country}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default SearchBar