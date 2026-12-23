import { useState } from 'react'
import { Mail, MessageCircle, Send, MapPin } from 'lucide-react'

export default function Contacts() {
  const [sent, setSent] = useState(false)
  const submit = e => { e.preventDefault(); setSent(true); e.currentTarget.reset() }
  return (
    <div className="page-top">
      <section className="page-hero"><div className="container"><span className="eyebrow">Связаться с нами</span><h1>Контакты</h1><p>Поделитесь идеей, вопросом или предложением</p></div></section>
      <section className="container contacts-layout">
        <div className="contact-info">
          <h2>Мы всегда на связи</h2><p>Команда AVTOIJARA поможет подобрать автомобиль и ответит на ваши вопросы.</p>
          <a href="mailto:hello@avtoijara.com"><span><Mail /></span><div><small>Email</small><strong>hello@avtoijara.com</strong></div></a>
          <a href="https://telegram.org" target="_blank" rel="noreferrer"><span><MessageCircle /></span><div><small>Telegram</small><strong>@avtoijara</strong></div></a>
          <div className="contact-location"><span><MapPin /></span><div><small>Портал доступен</small><strong>Онлайн по всему миру</strong></div></div>
        </div>
        <form className="contact-form" onSubmit={submit}>
          <h2>Написать сообщение</h2>
          <label>Имя<input name="name" required placeholder="Ваше имя" /></label>
          <label>Email<input name="email" type="email" required placeholder="you@example.com" /></label>
          <label>Сообщение<textarea name="message" required rows="5" placeholder="Расскажите, чем мы можем помочь" /></label>
          <button className="btn btn-primary" type="submit"><Send size={17} /> Отправить</button>
          {sent && <p className="sent-message">Сообщение отправлено. Спасибо за обратную связь!</p>}
        </form>
      </section>
    </div>
  )
}
