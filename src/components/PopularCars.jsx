import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import CarCard from './CarCard'
import { carsData } from '../data/cars'

export default function PopularCars({ cars, favorites, toggleFavorite }) {
  const popular = (cars?.length ? cars : carsData).slice(0, 6)

  return (
    <section className="home-section popular-cars">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Популярный выбор</span>
            <h2>Популярные автомобили</h2>
            <p className="section-subtitle">Лучшие автомобили для комфортной и надежной аренды.</p>
          </div>
          <Link className="text-link" to="/cars">Все автомобили <ArrowRight size={16} /></Link>
        </div>
        <div className="cars-grid">
          {popular.map(car => (
            <CarCard
              key={car.id}
              car={car}
              favorite={favorites.includes(car.id)}
              onFavorite={toggleFavorite}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

