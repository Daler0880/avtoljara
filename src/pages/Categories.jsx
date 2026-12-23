import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { categories, games } from '../data/games'

export default function Categories() {
  return (
    <div className="page-top">
      <section className="page-hero"><div className="container"><span className="eyebrow">Выбери настроение</span><h1>Категории игр</h1><p>Исследуйте жанры и находите новые миры</p></div></section>
      <section className="container categories-page"><div className="category-grid">{categories.map((category, i) => <Link key={category} className={`category-card category-${i}`} to={`/games?category=${encodeURIComponent(category)}`}><span>0{i+1}</span><h3>{category}</h3><p>{games.filter(g => g.category === category).length} игр <ArrowRight size={15} /></p></Link>)}</div></section>
    </div>
  )
}
