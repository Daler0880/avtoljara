import { Link, NavLink } from 'react-router-dom'
import { CarFront, Heart, Menu, X } from 'lucide-react'

export default function Header({ favoritesCount, menuOpen, setMenuOpen }) {
  const close = () => setMenuOpen(false)
  return (
    <header className="header">
      <div className="container header-inner">
        <Link className="logo" to="/" onClick={close}>
          <span className="logo-mark"><CarFront size={22} /></span>
          <span>AVTO<b>IJARA</b></span>
        </Link>
        <nav className={menuOpen ? 'nav open' : 'nav'} aria-label="Основная навигация">
          <NavLink to="/" end onClick={close}>Главная</NavLink>
          <NavLink to="/cars" onClick={close}>Автомобили</NavLink>
          <NavLink to="/add" onClick={close}>Добавить авто</NavLink>
          <NavLink to="/favorites" onClick={close}>Избранное</NavLink>
          <NavLink to="/booking" onClick={close}>Бронирование</NavLink>
          <NavLink to="/profile" onClick={close}>Профиль</NavLink>
          <NavLink to="/about" onClick={close}>О проекте</NavLink>
          <NavLink to="/contacts" onClick={close}>Контакты</NavLink>
        </nav>
        <div className="header-actions">
          <Link className="header-icon" to="/favorites" aria-label={`Избранное: ${favoritesCount}`}>
            <Heart size={19} />
            {favoritesCount > 0 && <span>{favoritesCount}</span>}
          </Link>
          <button className="menu-button" onClick={() => setMenuOpen(v => !v)} aria-label="Меню">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  )
}
