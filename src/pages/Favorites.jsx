import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import Card from '../Card'

export default function Favorites({ cars, favorites, toggleFavorite }) {
  const items = cars.filter(car => favorites.includes(car.id))
  return (
    <div className="page-top">
      <section className="page-hero"><div className="container"><span className="eyebrow">Личная коллекция</span><h1>Избранное</h1><p>{items.length ? `Автомобилей в избранном: ${items.length}` : 'Создайте свою подборку автомобилей'}</p></div></section>
      <section className="container favorites-section">
        {items.length ? <div className="cars-grid">{items.map(car => <Card key={car.id} car={car} favorite onFavorite={toggleFavorite} />)}</div> :
          <div className="favorites-empty"><span><Heart size={38} /></span><h2>Избранного пока нет</h2><p>Нажмите на сердечко на карточке автомобиля.</p><Link className="btn btn-gold" to="/cars">Перейти в каталог</Link></div>}
      </section>
    </div>
  )
}
