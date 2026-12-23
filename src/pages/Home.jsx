import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Award, CarFront, Search, ShieldCheck, Star } from 'lucide-react'
import PopularCars from '../components/PopularCars'
import Advantages from '../components/Advantages'

export default function Home({ cars, favorites, toggleFavorite }) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const location = useLocation()
  const search = event => {
    event.preventDefault()
    navigate(query.trim() ? `/cars?q=${encodeURIComponent(query.trim())}` : '/cars')
  }
  return (
    <>
      {location.state?.success && <div className="success-toast" role="status">{location.state.success}</div>}
      <section className="hero">
        <div className="hero-overlay"/>
        <div className="container hero-content">
          <div className="hero-copy">
            <span className="eyebrow"><i/>Премиум прокат автомобилей</span>
            <h1>Найди автомобиль<br/><em>своей мечты</em></h1>
            <p>Автомобили премиум-класса, прозрачные условия и круглосуточная поддержка для каждой поездки.</p>
            <form className="hero-search" onSubmit={search}>
              <Search size={21}/>
              <input value={query} onChange={event => setQuery(event.target.value)} placeholder="Марка или модель автомобиля"/>
              <button type="submit">Найти</button>
            </form>
          </div>
        </div>
      </section>
      <section className="container quick-stats">
        <div><span><CarFront/></span><strong>{cars.length}+</strong><p>автомобилей</p></div>
        <div><span><ShieldCheck/></span><strong>100%</strong><p>страхование</p></div>
        <div><span><Award/></span><strong>24/7</strong><p>поддержка</p></div>
      </section>
      <PopularCars cars={cars} favorites={favorites} toggleFavorite={toggleFavorite} />
      <Advantages />
      <section className="home-section">
        <div className="container"><div className="section-heading centered"><div><span className="eyebrow">Отзывы клиентов</span><h2>Нам доверяют</h2></div></div>
          <div className="reviews-grid">
            {['Все прошло идеально: автомобиль чистый, оформление заняло пять минут.', 'Брал Range Rover для поездки. Отличный сервис и понятные условия.', 'Премиальный седан в отличном состоянии, поддержка ответила в любое время.'].map((text, index) => <article key={text}><div className="stars">{[1,2,3,4,5].map(star => <Star key={star} size={15} fill="currentColor"/>)}</div><p>{text}</p><strong>{['Алишер','Дмитрий','Мухаммад'][index]}</strong></article>)}
          </div>
        </div>
      </section>
      <section className="container contact-banner"><div><span className="eyebrow">Нужна помощь</span><h2>Подберём автомобиль под вашу поездку</h2></div><Link className="btn btn-gold" to="/contacts">Связаться с нами</Link></section>
    </>
  )
}
