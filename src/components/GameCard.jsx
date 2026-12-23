import { Link } from 'react-router-dom'
import { Heart, Star } from 'lucide-react'

export default function GameCard({ game, favorite, onFavorite }) {
  return (
    <article className="game-card">
      <div className="game-card-image">
        <img src={game.image} alt={game.name} onError={e => { e.currentTarget.src='https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=900&q=80' }} />
        <span className="game-category">{game.category}</span>
        <button className={`favorite-button ${favorite ? 'active' : ''}`} onClick={() => onFavorite(game.id)} aria-label={favorite ? `Удалить ${game.name} из избранного` : `Добавить ${game.name} в избранное`}>
          <Heart size={18} fill={favorite ? 'currentColor' : 'none'} />
        </button>
      </div>
      <div className="game-card-body">
        <div className="game-title-row"><h3>{game.name}</h3><span><Star size={14} fill="currentColor" /> {game.rating}</span></div>
        <p>{game.short}</p>
        <Link className="details-button" to={`/games/${game.id}`}>Подробнее</Link>
      </div>
    </article>
  )
}
