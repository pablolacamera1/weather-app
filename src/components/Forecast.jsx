function Forecast({ forecast }) {
  const dailyData = forecast.list.filter((item) =>
    item.dt_txt.includes('12:00:00')
  )

  return (
    <div style={{background: 'rgba(255,255,255,0.07)', border: '0.5px solid rgba(255,255,255,0.12)', borderRadius: '20px', padding: '1.25rem', marginTop: '1rem'}}>
      <p style={{color: '#94a3b8', fontSize: '13px', margin: '0 0 1rem'}}>Próximos 5 días</p>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '8px', textAlign: 'center'}}>
        {dailyData.map((day) => (
          <div key={day.dt} style={{background: 'rgba(255,255,255,0.05)', borderRadius: '12px', padding: '10px 4px'}}>
            <p style={{color: '#94a3b8', fontSize: '12px', margin: '0 0 6px'}}>
              {new Date(day.dt * 1000).toLocaleDateString('es-AR', { weekday: 'short' })}
            </p>
            <img
              src={`https://openweathermap.org/img/wn/${day.weather[0].icon}.png`}
              alt="icono"
              style={{width: '36px', height: '36px', margin: '0 auto'}}
            />
            <p style={{color: '#f8fafc', fontSize: '13px', fontWeight: '500', margin: 0}}>{Math.round(day.main.temp)}°</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Forecast