import { useAuth } from '../contexts/AuthContext'
import { useConfig } from '../contexts/ConfigContext'
import { Link } from 'react-router-dom'
import { format } from 'date-fns'
import { ru } from 'date-fns/locale'
import ImageSlider from '../components/ImageSlider'
import QualityBlock from '../components/QualityBlock'
import ContactsBlock from '../components/ContactsBlock'

const rooms = [
  { img: '/assets/3505f015e0d26644e8e4c.jpg', label: 'Зал' },
  { img: '/assets/339037.jpeg', label: 'Ресторан' },
  { img: '/assets/1686676944_elles-top-p-letnyaya-ploshcha.jpg', label: 'Летняя веранда' },
  { img: '/assets/1671649122_idei-club-p-veranda-.jpg', label: 'Закрытая веранда' },
]

export default function Dashboard() {
  const { user } = useAuth()
  const { config } = useConfig()

  return (
    <div className="space-y-6 animate-in">
      <section className="card !p-5 bg-gradient-to-br from-white to-banquet-peach/30">
        <p className="text-secondary text-[11px] uppercase tracking-wide">Личный кабинет</p>
        <h1 className="!text-[26px] leading-tight mt-1">
          Здравствуйте, {user.fullName.split(' ')[0]}!
        </h1>
        <p className="text-sm text-banquet-muted mt-2">{config.description}</p>
        <div className="mt-4 grid grid-cols-2 gap-2">
          <Link to="/applications/new" className="btn-primary text-center text-sm py-2.5">
            {config.labels?.createButton || 'Оформить бронирование'}
          </Link>
          <Link to="/applications" className="btn-secondary text-center text-sm py-2.5">
            {config.labels?.viewButton || 'Мои заявки'}
          </Link>
        </div>
      </section>

      <ImageSlider />

      {user.role === 'admin' && (
        <div className="rounded-2xl border border-banquet-gold/40 bg-banquet-peach/40 px-4 py-3 flex items-center justify-between gap-3">
          <p className="text-sm text-banquet-green">Режим администратора</p>
          <Link to="/admin/dashboard" className="btn-primary text-sm px-3 py-2">
            Панель
          </Link>
        </div>
      )}

      <section>
        <div className="flex items-end justify-between gap-2 mb-3">
          <h2 className="!text-xl">Помещения</h2>
          <Link to="/applications/new" className="text-xs link-accent">
            Выбрать →
          </Link>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-1 -mx-1 px-1 snap-x snap-mandatory">
          {rooms.map((room, i) => (
            <article
              key={room.label}
              className="snap-start shrink-0 w-[140px] rounded-2xl overflow-hidden border border-banquet-peach bg-white shadow-soft animate-fade-up"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <img src={room.img} alt={room.label} className="h-28 w-full object-cover" />
              <p className="text-center text-xs py-2.5 font-medium text-banquet-ink bg-banquet-cream/80">
                {room.label}
              </p>
            </article>
          ))}
        </div>
      </section>

      <div className="grid gap-4">
        <ContactsBlock />
        <QualityBlock />
      </div>

      <section className="card !p-4">
        <h3 className="!text-base">Профиль</h3>
        <dl className="mt-3 space-y-2 text-sm">
          <div className="flex justify-between gap-2 border-b border-banquet-peach/60 pb-2">
            <dt className="text-banquet-muted">Роль</dt>
            <dd className="font-medium">{user.role === 'admin' ? 'Администратор' : 'Пользователь'}</dd>
          </div>
          <div className="flex justify-between gap-2 border-b border-banquet-peach/60 pb-2">
            <dt className="text-banquet-muted">Email</dt>
            <dd className="font-medium truncate">{user.email}</dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-banquet-muted">На портале с</dt>
            <dd className="font-medium">
              {user.createdAt ? format(new Date(user.createdAt), 'd MMM yyyy', { locale: ru }) : 'Сегодня'}
            </dd>
          </div>
        </dl>
      </section>
    </div>
  )
}
