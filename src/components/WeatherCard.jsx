function WeatherCard({ weather }) {
  const icon = `https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`

  return (
    <div style={{background: 'rgba(255,255,255,0.07)', border: '0.5px solid rgba(255,255,255,0.12)', borderRadius: '20px', padding: '1.5rem', marginTop: '1rem'}}>
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start'}}>
        <div>
          <p style={{color: '#94a3b8', fontSize: '13px', margin: '0 0 4px'}}>{weather.sys.country}</p>
          <h2 style={{color: '#f8fafc', fontSize: '28px', fontWeight: '500', margin: '0 0 4px'}}>{weather.name}</h2>
          <p style={{color: '#94a3b8', fontSize: '14px', margin: 0, textTransform: 'capitalize'}}>{weather.weather[0].description}</p>
        </div>
        <img src={icon} alt="icono clima" style={{width: '72px', height: '72px'}} />
      </div>
      <p style={{color: '#f8fafc', fontSize: '72px', fontWeight: '200', margin: '1rem 0 0.5rem', lineHeight: 1}}>{Math.round(weather.main.temp)}°</p>
      <div style={{display: 'flex', gap: '1.5rem', color: '#94a3b8', fontSize: '13px', borderTop: '0.5px solid rgba(255,255,255,0.1)', paddingTop: '1rem', marginTop: '0.5rem'}}>
        <span>Sensación {Math.round(weather.main.feels_like)}°</span>
        <span>Humedad {weather.main.humidity}%</span>
        <span>Viento {Math.round(weather.wind.speed)} km/h</span>
      </div>
    </div>
  )
}

export default WeatherCard