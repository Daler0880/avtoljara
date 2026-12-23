import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Heart, Calendar, Gamepad2, Monitor, Star } from 'lucide-react'
import { games } from '../data/games'
import NotFound from '../NotFound'

export default function GameDetails({ favorites, toggleFavorite }) {
  const { id } = useParams()
  const game = games.find(item => item.id === id)
  if (!game) return <NotFound />
  const favorite = favorites.includes(game.id)
  return (
    <div className="page-top details-page">
      <div className="container breadcrumbs"><Link to="/games">Все игры</Link><span>/</span><span>{game.name}</span></div>
      <section className="container details-layout">
        <div className="details-cover"><img src={game.image} alt={game.name} /><span className="cover-glow" /></div>
        <aside className="details-info">
          <span className="game-category-detail">{game.category}</span>
          <h1>{game.name}</h1>
          <div className="details-rating"><Star size={16} fill="currentColor" /><strong>{game.rating}</strong><span>оценка игроков</span></div>
          <div className="details-spec-grid">
            <div><Calendar size={18} /><span>Год выпуска<strong>{game.year}</strong></span></div>
            <div><Gamepad2 size={18} /><span>Режим<strong>{game.mode}</strong></span></div>
            <div><Monitor size={18} /><span>Платформы<strong>{game.platforms}</strong></span></div>
          </div>
          <button className={`btn btn-primary detail-favorite ${favorite ? 'active' : ''}`} onClick={() => toggleFavorite(game.id)}><Heart size={18} fill={favorite ? 'currentColor' : 'none'} /> {favorite ? 'Убрать из избранного' : 'В избранное'}</button>
          <Link className="btn btn-ghost" to="/games"><ArrowLeft size={18} /> Вернуться в каталог</Link>
        </aside>
      </section>
      <section className="container details-description"><span className="eyebrow">Об игре</span><h2>Подробнее о {game.name}</h2><p>{game.description}</p></section>
    </div>
  )
}
