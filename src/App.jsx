import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import FavoritesPage from './pages/FavoritesPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/favorites" element={<FavoritesPage />} />
    </Routes>
  )
}

export default App