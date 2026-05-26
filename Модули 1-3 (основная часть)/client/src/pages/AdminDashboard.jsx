import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import clsx from 'clsx'
import { useConfig } from '../contexts/ConfigContext'
import { applicationService } from '../services/applications'
import toast from 'react-hot-toast'

export default function AdminDashboard() {
  const { config } = useConfig()
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadStats()
  }, [])

  const loadStats = async () => {
    try {
      const data = await applicationService.getStats()
      setStats(data)
    } catch {
      toast.error('Ошибка при загрузке статистики')
    }
    setLoading(false)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-banquet-gold"></div>
      </div>
    )
  }

  const statCards = [
    { name: 'Всего заявок', value: stats?.totalApplications || 0, accent: 'text-banquet-red' },
    { name: 'Новые', value: stats?.newApplications || 0, accent: 'text-banquet-gold' },
    { name: 'Назначено', value: stats?.assignedApplications || 0, accent: 'text-banquet-green' },
    { name: 'Завершено', value: stats?.completedApplications || 0, accent: 'text-banquet-green' },
    { name: 'Пользователей', value: stats?.totalUsers || 0, accent: 'text-banquet-red' },
  ]

  return (
    <div className="space-y-6 animate-in">
      <div className="border-l-4 border-banquet-gold pl-4">
        <h1 className="!text-[28px]">Панель администратора</h1>
        <p className="text-secondary mt-1">{config.title}</p>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-1 snap-x">
        {statCards.map((stat) => (
          <div key={stat.name} className="card !p-4 snap-start shrink-0 min-w-[130px]">
            <p className="text-secondary text-[11px] leading-tight">{stat.name}</p>
            <p className={clsx('text-2xl font-bold mt-2', stat.accent)}>{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="card bg-gradient-to-r from-banquet-peach/40 to-white">
        <h3>Управление заявками</h3>
        <p className="text-sm text-banquet-muted mt-2">Фильтры, сортировка и смена статусов</p>
        <Link to="/admin/applications" className="btn-primary inline-flex mt-4">
          Открыть список
        </Link>
      </div>

      <div className="card !p-4">
        <h3 className="!text-base">Возможности</h3>
        <ul className="mt-3 space-y-2 text-sm text-banquet-muted">
          <li className="flex gap-2">
            <span className="text-banquet-gold">•</span>
            Фильтры и поиск заявок
          </li>
          <li className="flex gap-2">
            <span className="text-banquet-gold">•</span>
            Сортировка и постраничная навигация
          </li>
          <li className="flex gap-2">
            <span className="text-banquet-gold">•</span>
            Изменение статуса через всплывающее окно
          </li>
        </ul>
      </div>
    </div>
  )
}
