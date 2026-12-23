import { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Catalog from './pages/Catalog'
import Favorites from './pages/Favorites'
import About from './pages/About'
import Contacts from './pages/Contacts'
import NotFound from './NotFound'
import AddCar from './pages/AddCar'
import CarDetails from './pages/CarDetails'
import Booking from './pages/Booking'
import Profile from './pages/Profile'
import initialCars from './cars'

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [cars, setCars] = useState(() => {
    try { return JSON.parse(localStorage.getItem('avtoijara_cars')) || initialCars } catch { return initialCars }
  })
  const [favorites, setFavorites] = useState(() => {
    try { return JSON.parse(localStorage.getItem('avtoijara_favorites')) || [] } catch { return [] }
  })
  const [bookings, setBookings] = useState(() => {
    try { return JSON.parse(localStorage.getItem('avtoijara_bookings')) || [] } catch { return [] }
  })
  const [profile, setProfile] = useState(() => {
    try { return JSON.parse(localStorage.getItem('avtoijara_profile')) || { name: 'Гость AVTOIJARA', phone: '', email: '' } } catch { return { name: 'Гость AVTOIJARA', phone: '', email: '' } }
  })

  useEffect(() => {
    localStorage.setItem('avtoijara_cars', JSON.stringify(cars))
  }, [cars])
  useEffect(() => { localStorage.setItem('avtoijara_favorites', JSON.stringify(favorites)) }, [favorites])
  useEffect(() => { localStorage.setItem('avtoijara_bookings', JSON.stringify(bookings)) }, [bookings])
  useEffect(() => { localStorage.setItem('avtoijara_profile', JSON.stringify(profile)) }, [profile])

  const toggleFavorite = id => {
    setFavorites(current =>
      current.includes(id)
        ? current.filter(item => item !== id)
        : [...current, id]
    )
  }

  return (
    <div className="app-shell">
      <Header
        favoritesCount={favorites.length}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />
      <main>
        <Routes>
          <Route path="/" element={<Home cars={cars} favorites={favorites} toggleFavorite={toggleFavorite} />} />
          <Route path="/add" element={<AddCar cars={cars} setCars={setCars} />} />
          <Route path="/cars" element={<Catalog cars={cars} favorites={favorites} toggleFavorite={toggleFavorite} />} />
          <Route path="/catalog" element={<Catalog cars={cars} favorites={favorites} toggleFavorite={toggleFavorite} />} />
          <Route path="/cars/:id" element={<CarDetails cars={cars} favorites={favorites} toggleFavorite={toggleFavorite} />} />
          <Route path="/favorites" element={<Favorites cars={cars} favorites={favorites} toggleFavorite={toggleFavorite} />} />
          <Route path="/booking" element={<Booking cars={cars} setBookings={setBookings} />} />
          <Route path="/profile" element={<Profile cars={cars} favorites={favorites} bookings={bookings} profile={profile} setProfile={setProfile} toggleFavorite={toggleFavorite} />} />
          <Route path="/about" element={<About />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
