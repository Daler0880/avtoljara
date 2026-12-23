import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal } from 'lucide-react'
import Card from '../Card'

export default function Catalog({ cars, favorites, toggleFavorite }) {
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState(params.get('q') || '')
  const category = params.get('category') || ''
  const [sort, setSort] = useState('default')
  const [brand, setBrand] = useState('')
  const [body, setBody] = useState(params.get('body') || '')
  const [maxPrice, setMaxPrice] = useState(32000)
  const [year, setYear] = useState('')
  const brands = useMemo(() => [...new Set(cars.map(car => car.brand))], [cars])
  const filtered = useMemo(() => cars.filter(car => {
    const text = `${car.name} ${car.brand} ${car.category}`.toLowerCase()
    return (!category || car.category === category) && (!body || car.category === body) &&
      (!brand || car.brand === brand) && (!year || car.year >= Number(year)) &&
      car.price <= Number(maxPrice) && (!query || text.includes(query.toLowerCase()))
  }), [cars, category, body, brand, year, maxPrice, query])
  const sortedCars = useMemo(() => {
    const copy = [...filtered]
    if (sort === 'asc') copy.sort((a, b) => a.price - b.price)
    if (sort === 'desc') copy.sort((a, b) => b.price - a.price)
    return copy
  }, [filtered, sort])
  return (
    <div className="page-top catalog-page">
      <section className="page-hero"><div className="container"><span className="eyebrow">Каталог AVTOIJARA</span><h1>Все автомобили</h1><p>Выберите подходящий автомобиль для каждой поездки</p></div></section>
      <section className="container catalog-layout">
        <aside className="filters">
          <div className="filter-title"><h3><SlidersHorizontal size={18} /> Фильтры</h3><button onClick={() => { setQuery(''); setBrand(''); setBody(''); setYear(''); setMaxPrice(32000); setParams({}) }}>Сбросить</button></div>
          <label>Поиск<input value={query} onChange={e => setQuery(e.target.value)} placeholder="Название автомобиля" /></label>
          <label>Марка<select value={brand} onChange={e => setBrand(e.target.value)}><option value="">Все марки</option>{brands.map(item => <option key={item}>{item}</option>)}</select></label>
          <label>Тип кузова<select value={body} onChange={e => setBody(e.target.value)}><option value="">Все типы</option><option>Седан</option><option>Внедорожник</option></select></label>
          <label>Год выпуска<select value={year} onChange={e => setYear(e.target.value)}><option value="">Любой год</option><option value="2025">2025</option><option value="2024">2024</option><option value="2023">2023</option></select></label>
          <label>Цена до: {Number(maxPrice).toLocaleString('ru-RU')} ₽<input className="range-input" type="range" min="1500" max="32000" step="500" value={maxPrice} onChange={e => setMaxPrice(e.target.value)}/></label>
        </aside>
        <div className="catalog-results">
          <div className="catalog-toolbar">
            <span>Найдено: <b>{sortedCars.length}</b></span>
            <label className="sort-control">Сортировка
              <select value={sort} onChange={event => setSort(event.target.value)}>
                <option value="default">По умолчанию</option>
                <option value="asc">Дешевле → дороже</option>
                <option value="desc">Дороже → дешевле</option>
              </select>
            </label>
          </div>
          {sortedCars.length ? <div className="cars-grid catalog-grid">{sortedCars.map(car => <Card key={car.id} car={car} favorite={favorites.includes(car.id)} onFavorite={toggleFavorite} compare={false} onCompare={() => {}} />)}</div> :
            <div className="empty-state"><Search size={38} /><h3>Автомобили не найдены</h3><button className="btn btn-primary" onClick={() => { setQuery(''); setParams({}) }}>Показать все автомобили</button></div>}
        </div>
      </section>
    </div>
  )
}
