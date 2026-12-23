export default function AdvantageCard({ icon: Icon, title, description }) {
  return (
    <article className="advantage-card">
      <span className="advantage-icon"><Icon size={34} /></span>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  )
}

