import { Link } from 'react-router-dom'
import { Home } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="not-found page-top">
      <span>404</span>
      <h1>Страница не найдена</h1>
      <p>Такой страницы в каталоге AVTOIJARA нет.</p>
      <Link className="btn btn-primary" to="/">
        <Home size={17} /> На главную
      </Link>
    </div>
  )
}
