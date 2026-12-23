import { Link, useParams } from 'react-router-dom'
import { Calendar, Cog, Fuel, Heart, ShieldCheck, Users } from 'lucide-react'

export default function CarDetails({ cars, favorites, toggleFavorite }) {
  const { id } = useParams()
  const car = cars.find(item => item.id === id)
  if (!car) return <div className="page-top not-found"><h1>Автомобиль не найден</h1><Link className="btn btn-gold" to="/cars">В каталог</Link></div>
  const favorite = favorites.includes(car.id)
  return (
    <div className="page-top details-page">
      <div className="container breadcrumbs"><Link to="/cars">Каталог</Link><span>/</span><span>{car.name}</span></div>
      <section className="container details-layout">
        <div className="details-gallery">
          <img className="details-main-image" src={car.image} alt={car.name}/>
          <div className="details-thumbs">{car.gallery.map((image, index) => <img key={index} src={image} alt={`${car.name} вид ${index + 1}`}/>)}</div>
        </div>
        <aside className="details-card">
          <span className="car-category">{car.brand} · {car.category}</span>
          <h1>{car.name}</h1>
          <div className="details-price"><strong>{car.price.toLocaleString('ru-RU')} ₽</strong><span>/ сутки</span></div>
          <div className="details-specs">
            <span><Calendar/>Год<strong>{car.year}</strong></span><span><Users/>Места<strong>{car.seats}</strong></span>
            <span><Cog/>Коробка<strong>{car.transmission}</strong></span><span><Fuel/>Топливо<strong>{car.fuel}</strong></span>
          </div>
          <Link className="btn btn-gold details-book" to={`/booking?car=${encodeURIComponent(car.id)}`}>Забронировать</Link>
          <button className={`btn btn-ghost ${favorite ? 'active' : ''}`} onClick={() => toggleFavorite(car.id)}><Heart size={18} fill={favorite ? 'currentColor' : 'none'}/>{favorite ? 'В избранном' : 'В избранное'}</button>
        </aside>
      </section>
      <section className="container details-content">
        <article><span className="eyebrow">Описание</span><h2>О автомобиле</h2><p>{car.description}</p></article>
        <article><h2>Комплектация</h2><div className="feature-list">{car.features.map(feature => <span key={feature}><ShieldCheck size={17}/>{feature}</span>)}</div></article>
        <article><h2>Условия аренды</h2><div className="conditions-list">{car.conditions.map(condition => <p key={condition}>{condition}</p>)}</div></article>
      </section>
    </div>
  )
}
