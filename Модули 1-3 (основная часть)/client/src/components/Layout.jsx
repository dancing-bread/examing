import { Link, Outlet, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { useConfig } from '../contexts/ConfigContext'
import PageLogo from './PageLogo'
import SocialLinks from './SocialLinks'
import clsx from 'clsx'

function NavIcon({ name }) {
  const paths = {
    home: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0a1 1 0 01-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 01-1 1h-2z',
    list: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2',
    plus: 'M12 4v16m8-8H4',
    admin: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z',
  }
  return (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={paths[name]} />
    </svg>
  )
}

export default function Layout() {
  const { user, logout } = useAuth()
  const { config } = useConfig()
  const navigate = useNavigate()
  const location = useLocation()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const isActive = (path) => location.pathname.startsWith(path)

  const userLinks = [
    { to: '/dashboard', label: 'Главная', icon: 'home', match: '/dashboard' },
    { to: '/applications', label: 'Заявки', icon: 'list', match: '/applications', exact: true },
    { to: '/applications/new', label: 'Бронь', icon: 'plus', match: '/applications/new' },
  ]

  const adminLinks = [
    { to: '/admin/dashboard', label: 'Панель', icon: 'admin', match: '/admin/dashboard' },
    { to: '/admin/applications', label: 'Заявки', icon: 'list', match: '/admin/applications' },
  ]

  const mobileLinks = user.role === 'admin' ? adminLinks : userLinks

  return (
    <div className="min-h-screen bg-banquet-cream app-shell md:max-w-none flex flex-col">
      <header className="bg-gradient-to-b from-white to-banquet-cream border-b border-banquet-peach/80 shrink-0">
        <div className="px-4 py-3">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <PageLogo className="h-10 w-10 shrink-0 ring-2 ring-banquet-peach rounded-full" />
              <div className="min-w-0">
                <h1 className="!text-xl leading-tight truncate">{config.title}</h1>
                <p className="text-secondary truncate">{user.fullName}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="shrink-0 text-xs font-medium px-3 py-1.5 rounded-lg border border-banquet-peach text-banquet-green hover:bg-banquet-peach/60 transition-colors"
            >
              Выйти
            </button>
          </div>

          <nav className="hidden md:flex mt-4 gap-6 border-t border-banquet-peach/50 pt-3">
            {user.role === 'admin' ? (
              <>
                <Link
                  to="/admin/dashboard"
                  className={clsx(
                    'text-sm font-medium transition-colors',
                    isActive('/admin/dashboard') ? 'text-banquet-red' : 'text-banquet-muted hover:text-banquet-red'
                  )}
                >
                  Панель управления
                </Link>
                <Link
                  to="/admin/applications"
                  className={clsx(
                    'text-sm font-medium transition-colors',
                    isActive('/admin/applications') ? 'text-banquet-red' : 'text-banquet-muted hover:text-banquet-red'
                  )}
                >
                  Все заявки
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/dashboard"
                  className={clsx(
                    'text-sm font-medium transition-colors',
                    isActive('/dashboard') ? 'text-banquet-red' : 'text-banquet-muted hover:text-banquet-red'
                  )}
                >
                  Главная
                </Link>
                <Link
                  to="/applications"
                  className={clsx(
                    'text-sm font-medium transition-colors',
                    isActive('/applications') && !isActive('/applications/new')
                      ? 'text-banquet-red'
                      : 'text-banquet-muted hover:text-banquet-red'
                  )}
                >
                  {config.labels?.viewButton || 'Мои заявки'}
                </Link>
                <Link
                  to="/applications/new"
                  className={clsx(
                    'text-sm font-medium transition-colors',
                    isActive('/applications/new') ? 'text-banquet-red' : 'text-banquet-muted hover:text-banquet-red'
                  )}
                >
                  {config.labels?.createButton || 'Новая заявка'}
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="flex-1 px-4 py-6 pb-24 md:pb-8 md:max-w-3xl md:mx-auto w-full">
        <Outlet />
      </main>

      <nav
        className="md:hidden fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[390px] z-50 bg-white/95 backdrop-blur border-t border-banquet-peach shadow-soft"
        aria-label="Основная навигация"
      >
        <div className="flex">
          {mobileLinks.map((link) => {
            const active = link.exact
              ? location.pathname === link.to
              : isActive(link.match)
            return (
              <Link
                key={link.to}
                to={link.to}
                className={clsx('nav-tab', active ? 'nav-tab-active' : 'nav-tab-inactive')}
              >
                <NavIcon name={link.icon} />
                <span>{link.label}</span>
              </Link>
            )
          })}
        </div>
      </nav>

      <footer className="hidden md:block border-t border-banquet-peach bg-white py-4 px-6 shrink-0">
        <div className="max-w-3xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <SocialLinks className="!justify-start" />
          <div className="text-left sm:text-right">
            <p className="text-xs text-banquet-muted">{config.contacts?.address}</p>
            <p className="text-xs text-banquet-muted">{config.contacts?.phone}</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
