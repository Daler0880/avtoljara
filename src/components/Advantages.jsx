import { CarFront, BadgeDollarSign, CalendarCheck, Headphones } from 'lucide-react'
import AdvantageCard from './AdvantageCard'

const advantages = [
  { icon: CarFront, title: 'Большой выбор автомобилей', description: 'Автомобили разных классов и марок для любой поездки.' },
  { icon: BadgeDollarSign, title: 'Доступные цены', description: 'Прозрачная стоимость аренды без скрытых платежей.' },
  { icon: CalendarCheck, title: 'Быстрое бронирование', description: 'Удобное оформление заявки всего за несколько минут.' },
  { icon: Headphones, title: 'Поддержка клиентов', description: 'Помощь и консультации при возникновении вопросов.' },
]

export default function Advantages() {
  return (
    <section className="home-section benefits advantages">
      <div className="container">
        <div className="section-heading centered">
          <div>
            <span className="eyebrow">Почему AVTOLJARA</span>
            <h2>Почему выбирают AVTOLJARA</h2>
          </div>
        </div>
        <div className="advantage-grid">
          {advantages.map(item => (
            <AdvantageCard
              key={item.title}
              icon={item.icon}
              title={item.title}
              description={item.description}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
