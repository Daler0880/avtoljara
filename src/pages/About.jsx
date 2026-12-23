import { Link } from 'react-router-dom'
import { ArrowRight, ShieldCheck, Sparkles, Users } from 'lucide-react'

export default function About() {
  return (
    <div className="page-top">
      <section className="page-hero"><div className="container"><span className="eyebrow">О компании</span><h1>AVTOIJARA</h1><p>Надежная аренда автомобилей премиум-класса</p></div></section>
      <section className="container about-layout">
        <div className="about-copy"><span className="eyebrow">Наше видение</span><h2>Делаем аренду удобной и прозрачной</h2><p>AVTOIJARA объединяет проверенные автомобили, понятные условия и современный сервис в одном каталоге.</p><p>Мы предлагаем решения для деловых поездок, семейных путешествий и особых мероприятий с круглосуточной поддержкой.</p><Link className="btn btn-gold" to="/cars">Смотреть каталог <ArrowRight size={17} /></Link></div>
        <div className="about-values">
          <article><span><Sparkles /></span><h3>Современный каталог</h3><p>Автомобили с актуальными характеристиками и фотографиями.</p></article>
          <article><span><ShieldCheck /></span><h3>Надежность</h3><p>Страхование, регулярное обслуживание и проверенные условия.</p></article>
          <article><span><Users /></span><h3>Для каждого клиента</h3><p>Экономичные и премиальные автомобили для любой поездки.</p></article>
        </div>
      </section>
    </div>
  )
}
