import { Link } from 'react-router-dom'
import { CarFront } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link className="logo" to="/"><span className="logo-mark"><CarFront size={22} /></span><span>AVTO<b>IJARA</b></span></Link>
          <p>Премиальная аренда автомобилей для поездок, путешествий и особых событий.</p>
        </div>
        <div><h4>Навигация</h4><Link to="/cars">Каталог</Link><Link to="/booking">Бронирование</Link><Link to="/favorites">Избранное</Link></div>
        <div><h4>Проект</h4><Link to="/about">О проекте</Link><Link to="/contacts">Контакты</Link></div>
        <div><h4>Статус</h4><span className="status-online"><i /> Портал работает</span></div>
      </div>
      <div className="container footer-bottom"><span>© 2026 AVTOIJARA</span><span>Drive your dream</span></div>
    </footer>
  )
}
