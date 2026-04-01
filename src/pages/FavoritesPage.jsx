import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function FavoritesPage() {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('favorites')
    return saved ? JSON.parse(saved) : []
  })

  const navigate = useNavigate()

  function removeFavorite(city) {
    const newFavorites = favorites.filter((f) => f !== city)
    setFavorites(newFavorites)
    localStorage.setItem('favorites', JSON.stringify(newFavorites))
  }

  function goToCity(city) {
    navigate(`/?city=${city}`)
  }

  return (
    <div style={{minHeight: '100vh', background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)', padding: '2rem'}}>
      <div style={{maxWidth: '480px', margin: '0 auto'}}>

        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem'}}>
          <h1 style={{color: '#f8fafc', fontSize: '22px', fontWeight: '500', margin: 0}}>Mis Favoritos</h1>
          <button
            onClick={() => navigate('/')}
            style={{background: 'rgba(255,255,255,0.1)', border: '0.5px solid rgba(255,255,255,0.2)', color: '#cbd5e1', padding: '8px 16px', borderRadius: '20px', fontSize: '13px', cursor: 'pointer'}}
          >
            ← Volver
          </button>
        </div>

        {favorites.length === 0 ? (
          <p style={{color: '#94a3b8', textAlign: 'center'}}>No tenés ciudades favoritas todavía.</p>
        ) : (
          <div style={{display: 'flex', flexDirection: 'column', gap: '12px'}}>
            {favorites.map((city) => (
              <div key={city} style={{background: 'rgba(255,255,255,0.07)', border: '0.5px solid rgba(255,255,255,0.12)', borderRadius: '16px', padding: '1rem 1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                <span style={{color: '#f8fafc', fontSize: '17px', fontWeight: '500'}}>{city}</span>
                <div style={{display: 'flex', gap: '8px'}}>
                  <button
                    onClick={() => goToCity(city)}
                    style={{background: 'rgba(59,130,246,0.15)', border: '0.5px solid rgba(59,130,246,0.3)', color: '#93c5fd', padding: '8px 14px', borderRadius: '10px', fontSize: '13px', cursor: 'pointer'}}
                  >
                    Ver clima
                  </button>
                  <button
                    onClick={() => removeFavorite(city)}
                    style={{background: 'rgba(239,68,68,0.15)', border: '0.5px solid rgba(239,68,68,0.3)', color: '#fca5a5', padding: '8px 14px', borderRadius: '10px', fontSize: '13px', cursor: 'pointer'}}
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  )
}

export default FavoritesPage