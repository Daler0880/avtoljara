import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CarFront, CirclePlus } from 'lucide-react'

export default function AddCar({ cars, setCars }) {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', brand: '', price: '', year: '', fuel: 'Бензин', transmission: 'Автомат', seats: '5', image: '', description: '' })
  const [errors, setErrors] = useState({})
  const change = event => setForm(current => ({ ...current, [event.target.name]: event.target.value }))

  const submit = event => {
    event.preventDefault()
    const nextErrors = {}
    const cleanName = form.name.trim()
    const numericPrice = Number(form.price)
    const numericYear = Number(form.year)
    const currentYear = new Date().getFullYear()
    if (!cleanName) nextErrors.name = 'Введите название автомобиля.'
    if (!form.brand.trim()) nextErrors.brand = 'Введите марку автомобиля.'
    if (!form.price.trim()) nextErrors.price = 'Введите цену аренды.'
    else if (!Number.isFinite(numericPrice) || numericPrice <= 0) nextErrors.price = 'Цена должна быть положительным числом.'
    if (!form.year.trim()) nextErrors.year = 'Введите год выпуска.'
    else if (!Number.isInteger(numericYear) || numericYear < 1886 || numericYear > currentYear + 1) nextErrors.year = 'Введите корректный год выпуска.'
    if (!Number(form.seats) || Number(form.seats) < 1) nextErrors.seats = 'Введите количество мест.'
    if (!form.image.trim()) nextErrors.image = 'Введите URL фотографии.'
    if (!form.description.trim()) nextErrors.description = 'Введите описание автомобиля.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return
    const yangi = {
      id: `car-${Date.now()}`,
      brand: form.brand.trim(),
      name: cleanName,
      category: 'Новый автомобиль',
      price: numericPrice,
      year: numericYear,
      seats: Number(form.seats),
      transmission: form.transmission,
      fuel: form.fuel,
      status: 'Доступен',
      image: form.image.trim(),
      gallery: [form.image.trim(), form.image.trim(), form.image.trim()],
      description: form.description.trim(),
      features: ['Климат-контроль', 'Навигация', 'Камера заднего вида'],
      conditions: ['Возраст водителя от 21 года', 'Опыт вождения от 2 лет', 'Полная страховка'],
    }
    setCars([...cars, yangi])
    navigate('/', { state: { success: `Автомобиль «${cleanName}» успешно добавлен` } })
  }

  return (
    <div className="page-top add-car-page">
      <section className="page-hero"><div className="container"><span className="eyebrow">AVTOIJARA</span><h1>Добавить автомобиль</h1><p>Заполните данные для нового объявления</p></div></section>
      <section className="container add-car-layout">
        <div className="add-car-heading">
          <span className="add-car-icon"><CarFront size={30} /></span>
          <div><span className="eyebrow">Новое объявление</span><h2>Данные автомобиля</h2><p>Укажите основную информацию для каталога.</p></div>
        </div>
        <form className="add-car-form" onSubmit={submit} noValidate>
          <label htmlFor="car-name">Название автомобиля
            <input id="car-name" name="name" value={form.name} onChange={change} placeholder="Например: Toyota Camry" />
            {errors.name && <span className="field-error">{errors.name}</span>}
          </label>
          <label htmlFor="car-brand">Марка автомобиля
            <input id="car-brand" name="brand" value={form.brand} onChange={change} placeholder="Например: Toyota" />
            {errors.brand && <span className="field-error">{errors.brand}</span>}
          </label>
          <label>Цена аренды за день
            <input name="price" type="number" min="1" step="1" value={form.price} onChange={change} placeholder="Например: 3500" />
            {errors.price && <span className="field-error">{errors.price}</span>}
          </label>
          <label htmlFor="car-year">Год выпуска
            <input id="car-year" name="year" type="number" min="1886" step="1" value={form.year} onChange={change} placeholder="Например: 2025" />
            {errors.year && <span className="field-error">{errors.year}</span>}
          </label>
          <div className="form-grid">
            <label>Тип топлива<select name="fuel" value={form.fuel} onChange={change}><option>Бензин</option><option>Дизель</option><option>Гибрид</option><option>Электро</option></select></label>
            <label>Коробка передач<select name="transmission" value={form.transmission} onChange={change}><option>Автомат</option><option>Робот</option><option>Механика</option></select></label>
            <label>Количество мест<input name="seats" type="number" min="1" value={form.seats} onChange={change}/>{errors.seats && <span className="field-error">{errors.seats}</span>}</label>
          </div>
          <label>URL фотографии<input name="image" value={form.image} onChange={change} placeholder="https://..." />{errors.image && <span className="field-error">{errors.image}</span>}</label>
          <label>Описание<textarea name="description" rows="4" value={form.description} onChange={change} placeholder="Расскажите об автомобиле" />{errors.description && <span className="field-error">{errors.description}</span>}</label>
          <button className="btn btn-gold add-car-submit" type="submit"><CirclePlus size={18} />Добавить автомобиль</button>
        </form>
      </section>
    </div>
  )
}
