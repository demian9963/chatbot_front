import { useLocation } from 'react-router-dom'
import { Bell } from 'lucide-react'
import './Header.css'

const PAGE_TITLES = {
  '/': 'Dashboard',
  '/ventas': 'Ventas',
}

export default function Header() {
  const location = useLocation()

  // Find matching title (handle /ventas/:id)
  let pageTitle = PAGE_TITLES[location.pathname]
  if (!pageTitle && location.pathname.startsWith('/ventas/')) {
    pageTitle = 'Detalle de Venta'
  }
  pageTitle = pageTitle || 'Dashboard'

  return (
    <header className="header">
      <div className="header__left">
        <h1 className="header__title">{pageTitle}</h1>
      </div>
      <div className="header__right">
        <button className="header__notification" aria-label="Notificaciones">
          <Bell size={20} />
          <span className="header__notification-dot" />
        </button>
      </div>
    </header>
  )
}
