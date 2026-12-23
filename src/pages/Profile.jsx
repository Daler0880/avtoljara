import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CalendarDays, Heart, Pencil, User } from 'lucide-react'
import Card from '../Card'

export default function Profile({ cars, favorites, bookings, profile, setProfile, toggleFavorite }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(profile)
  const favoriteCars = cars.filter(car => favorites.includes(car.id))
  const save = event => {
    event.preventDefault()
    setProfile(draft)
    setEditing(false)
  }
  return (
    <div className="page-top profile-page">
      <section className="page-hero"><div className="container"><span className="eyebrow">Личный кабинет</span><h1>Профиль</h1><p>Управляйте данными и бронированиями</p></div></section>
      <section className="container profile-layout">
        <aside className="profile-card">
          <div className="profile-avatar"><User size={34}/></div>
          {editing ? <form onSubmit={save} className="profile-form">
            <input value={draft.name} onChange={e => setDraft({...draft, name: e.target.value})} placeholder="Имя"/>
            <input value={draft.phone} onChange={e => setDraft({...draft, phone: e.target.value})} placeholder="Телефон"/>
            <input type="email" value={draft.email} onChange={e => setDraft({...draft, email: e.target.value})} placeholder="Email"/>
            <button className="btn btn-gold" type="submit">Сохранить</button>
          </form> : <>
            <h2>{profile.name}</h2><p>{profile.phone || 'Телефон не указан'}</p><p>{profile.email || 'Email не указан'}</p>
            <button className="btn btn-ghost" onClick={() => { setDraft(profile); setEditing(true) }}><Pencil size={15}/>Редактировать</button>
          </>}
        </aside>
        <div className="profile-content">
          <h2><CalendarDays size={21}/>Мои бронирования</h2>
          {bookings.length ? <div className="booking-history">{bookings.map(item => <article key={item.id}>
            <div><span className="status-pill">{item.status}</span><h3>{item.carName}</h3><p>{item.pickupDate} — {item.returnDate} · {item.days} дн.</p></div>
            <strong>{item.total.toLocaleString('ru-RU')} ₽</strong>
          </article>)}</div> : <div className="profile-empty"><p>У вас пока нет бронирований.</p><Link className="btn btn-gold" to="/booking">Оформить аренду</Link></div>}
          <h2><Heart size={21}/>Избранные автомобили</h2>
          {favoriteCars.length ? <div className="cars-grid profile-cars">{favoriteCars.map(car => <Card key={car.id} car={car} favorite onFavorite={toggleFavorite}/>)}</div> : <div className="profile-empty"><p>Избранного пока нет.</p><Link className="btn btn-ghost" to="/cars">Выбрать автомобиль</Link></div>}
        </div>
      </section>
    </div>
  )
}
