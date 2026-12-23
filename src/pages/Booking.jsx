import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CalendarDays, CheckCircle2, MapPin } from 'lucide-react'

export default function Booking({ cars, setBookings }) {
  const [params] = useSearchParams()
  const [form, setForm] = useState({
    name: '', phone: '', carId: params.get('car') || cars[0]?.id || '',
    pickupDate: '', returnDate: '', pickupPlace: '', returnPlace: '', wishes: '',
  })
  const [confirmed, setConfirmed] = useState(null)
  const [errors, setErrors] = useState({})
  const car = cars.find(item => item.id === form.carId) || cars[0]
  const change = event => setForm(current => ({ ...current, [event.target.name]: event.target.value }))
  const days = (() => {
    if (!form.pickupDate || !form.returnDate) return 0
    const diff = (new Date(form.returnDate) - new Date(form.pickupDate)) / 86400000
    return diff > 0 ? Math.ceil(diff) : 0
  })()
  const total = car ? car.price * days : 0

  const submit = event => {
    event.preventDefault()
    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'Введите имя.'
    if (!/^(\+?[0-9][0-9\s\-()]{7,})$/.test(form.phone)) nextErrors.phone = 'Введите корректный номер телефона.'
    if (!form.pickupDate) nextErrors.pickupDate = 'Выберите дату получения.'
    if (!form.returnDate || days === 0) nextErrors.returnDate = 'Дата возврата должна быть позже даты получения.'
    if (!form.pickupPlace.trim()) nextErrors.pickupPlace = 'Укажите место получения.'
    if (!form.returnPlace.trim()) nextErrors.returnPlace = 'Укажите место возврата.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return
    const booking = { id: `A-${Date.now()}`, ...form, carName: car.name, days, total, createdAt: new Date().toISOString(), status: 'Подтверждён' }
    setBookings(current => [booking, ...current])
    setConfirmed(booking)
  }

  if (confirmed) return (
    <div className="page-top"><section className="container booking-confirmed">
      <CheckCircle2 size={64}/><span className="eyebrow">Бронирование оформлено</span>
      <h1>Спасибо, {confirmed.name}!</h1><p>Номер заказа: <strong>{confirmed.id}</strong></p>
      <p>{confirmed.carName} · {confirmed.days} дн. · {confirmed.total.toLocaleString('ru-RU')} ₽</p>
    </section></div>
  )

  return (
    <div className="page-top booking-page">
      <section className="page-hero"><div className="container"><span className="eyebrow">Быстрое оформление</span><h1>Бронирование</h1><p>Оформите аренду за несколько минут</p></div></section>
      <section className="container booking-layout">
        <form className="booking-form" onSubmit={submit} noValidate>
          <h2>Данные аренды</h2>
          <div className="form-grid">
            <label>Имя клиента<input name="name" value={form.name} onChange={change}/>{errors.name && <span className="field-error">{errors.name}</span>}</label>
            <label>Номер телефона<input name="phone" value={form.phone} onChange={change} placeholder="+998..."/>{errors.phone && <span className="field-error">{errors.phone}</span>}</label>
          </div>
          <label>Автомобиль<select name="carId" value={form.carId} onChange={change}>{cars.map(item => <option value={item.id} key={item.id}>{item.name}</option>)}</select></label>
          <div className="form-grid">
            <label>Дата получения<input name="pickupDate" type="date" value={form.pickupDate} onChange={change}/>{errors.pickupDate && <span className="field-error">{errors.pickupDate}</span>}</label>
            <label>Дата возврата<input name="returnDate" type="date" value={form.returnDate} onChange={change}/>{errors.returnDate && <span className="field-error">{errors.returnDate}</span>}</label>
          </div>
          <div className="form-grid">
            <label>Место получения<input name="pickupPlace" value={form.pickupPlace} onChange={change} placeholder="Офис или адрес"/>{errors.pickupPlace && <span className="field-error">{errors.pickupPlace}</span>}</label>
            <label>Место возврата<input name="returnPlace" value={form.returnPlace} onChange={change} placeholder="Офис или адрес"/>{errors.returnPlace && <span className="field-error">{errors.returnPlace}</span>}</label>
          </div>
          <label>Дополнительные пожелания<textarea name="wishes" rows="4" value={form.wishes} onChange={change}/></label>
          <button className="btn btn-gold" type="submit">Подтвердить бронирование</button>
        </form>
        <aside className="booking-summary">
          {car && <img src={car.image} alt={car.name}/>}
          <h2>{car?.name}</h2><p>{car?.year} год · {car?.transmission}</p>
          <div><span><CalendarDays size={16}/> Срок аренды</span><strong>{days ? `${days} дн.` : 'Не выбран'}</strong></div>
          <div><span><MapPin size={16}/> Получение</span><strong>{form.pickupPlace || 'Не указано'}</strong></div>
          <div className="booking-total"><span>Итого</span><strong>{total.toLocaleString('ru-RU')} ₽</strong></div>
        </aside>
      </section>
    </div>
  )
}
