import { Link } from 'react-router-dom'
import { ArrowUpRight, Fuel, Heart, Cog, Users } from 'lucide-react'

export default function CarCard({ car, favorite, onFavorite }) {
  return (
    <article className="car-card">
      <div className="car-card-image">
        <img src={car.image} alt={car.name} />
        <span className={`status ${car.status === 'Доступен' ? '' : 'limited'}`}>{car.status}</span>
        <button
          className={`icon-button heart ${favorite ? 'active' : ''}`}
          onClick={() => onFavorite(car.id)}
          aria-label="Добавить в избранное"
          type="button"
        >
          <Heart size={18} fill={favorite ? 'currentColor' : 'none'} />
        </button>
      </div>
      <div className="car-card-body">
        <div className="car-card-heading">
          <div>
            <span className="car-category">{car.category}</span>
            <h3>{car.name}</h3>
            <p>{car.year} год</p>
          </div>
        </div>
        <div className="car-specs">
          <span><Users size={15} /> {car.seats} места</span>
          <span><Cog size={15} /> {car.transmission}</span>
          <span><Fuel size={15} /> {car.fuel}</span>
        </div>
        <div className="car-card-footer">
          <div className="price"><strong>{car.price.toLocaleString('ru-RU')} ₽</strong><span>/ сутки</span></div>
          <div className="card-actions">
            <Link className="btn btn-ghost" to={`/cars/${car.id}`}>Подробнее</Link>
            <Link className="btn btn-gold card-book" to={`/booking?car=${car.id}`} aria-label={`Забронировать ${car.name}`}>
              Забронировать
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}

