import { NavLink, useLocation } from 'react-router-dom'
import { LayoutDashboard, ShoppingBag, LogOut, X } from 'lucide-react'
import useAuthStore from '../../store/useAuthStore'
import './Sidebar.css'

const NAV_ITEMS = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/historial', label: 'Historial', icon: ShoppingBag },
]

export default function Sidebar({ isOpen, onClose }) {
  const { user, logout } = useAuthStore()
  const location = useLocation()

  const handleLogout = () => {
    logout()
    window.location.href = '/login'
  }

  return (
    <aside className={`sidebar ${isOpen ? 'sidebar--open' : ''}`}>
      {/* Brand */}
      <div className="sidebar__brand">
        <div className="sidebar__logo">A</div>
        <div className="sidebar__brand-text">
          <span className="sidebar__brand-name">Aurelia</span>
          <span className="sidebar__brand-sub">Dashboard</span>
        </div>
        <button 
          className="sidebar__close hidden-desktop" 
          onClick={onClose}
          aria-label="Cerrar menú"
        >
          <X size={20} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="sidebar__nav">
        <span className="sidebar__section-label">Menú</span>
        {NAV_ITEMS.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) =>
              `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`
            }
          >
            <item.icon size={20} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* User Section */}
      <div className="sidebar__footer">
        <div className="sidebar__user">
          <div className="sidebar__avatar">
            {user?.nombre?.[0] || 'A'}
          </div>
          <div className="sidebar__user-info">
            <span className="sidebar__user-name">{user?.nombre || 'Admin'}</span>
            <span className="sidebar__user-email">{user?.email || ''}</span>
          </div>
        </div>
        <button className="sidebar__logout" onClick={handleLogout} title="Cerrar sesión">
          <LogOut size={18} />
        </button>
      </div>
    </aside>
  )
}
