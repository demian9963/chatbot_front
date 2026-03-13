import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Search, Calendar as CalendarIcon } from 'lucide-react'
import useAppStore from '../../store/useAppStore'
import './Header.css'

const CAMPANAS_DISPONIBLES = [
  'Pack Lettering Premium',
  'Pack Lettering Básico',
  'Pack Caligrafía',
  'Pack Acuarela',
  'Pack Sketching',
  'Pack Procreate Brushes',
  'Pack Plantillas Notion',
  'Pack Edición de Video',
  'Pack Diseño Logos',
  'Pack Branding Inicial',
  'Pack Recursos Canva',
  'Pack Fuentes Premium',
  'Pack Fotografía',
  'Pack Animación 2D',
  'Pack Guiones Redes',
  'Todos los productos'
]

export default function Header() {
  const location = useLocation()
  const { campanaActual, setCampanaActual, fechaInicio, setFechaInicio, fechaFin, setFechaFin } = useAppStore()

  const [localCampana, setLocalCampana] = useState(campanaActual || '')
  const [localFechaInicio, setLocalFechaInicio] = useState(fechaInicio || '')
  const [localFechaFin, setLocalFechaFin] = useState(fechaFin || '')

  useEffect(() => {
    setLocalCampana(campanaActual || '')
    setLocalFechaInicio(fechaInicio || '')
    setLocalFechaFin(fechaFin || '')
  }, [campanaActual, fechaInicio, fechaFin])

  const handleFilter = () => {
    setCampanaActual(localCampana)
    setFechaInicio(localFechaInicio)
    setFechaFin(localFechaFin)
  }

  const handleClear = () => {
    setLocalCampana('')
    setLocalFechaInicio('')
    setLocalFechaFin('')
    setCampanaActual('')
    setFechaInicio('')
    setFechaFin('')
  }

  let pageTitle = ''
  if (location.pathname === '/historial') pageTitle = 'Historial'
  if (location.pathname.startsWith('/ventas/')) pageTitle = 'Detalle de Venta'
  if (location.pathname === '/login') pageTitle = 'Login'

  const isDashboard = location.pathname === '/'

  return (
    <header className="header">
      <div className="header__left">
        {isDashboard ? (
          <div className="header__filters">
            <div className="header__search">
              <Search size={16} className="header__search-icon" />
              <input 
                type="text"
                list="campanas-list"
                value={localCampana} 
                onChange={(e) => {
                  setLocalCampana(e.target.value)
                  // No borramos las fechas locales al escribir, 
                  // la persona puede combinarlas si quiere.
                }}
                placeholder="Buscar campaña..."
                className="header__search-input"
              />
              <datalist id="campanas-list">
                {CAMPANAS_DISPONIBLES.map(c => (
                  <option key={c} value={c} />
                ))}
              </datalist>
            </div>
            
            <div className="header__date-filters">
              <div className="header__date-input-wrap">
                <input 
                  type="date" 
                  value={localFechaInicio} 
                  onChange={(e) => setLocalFechaInicio(e.target.value)}
                  className="header__date-input"
                  title="Fecha inicio"
                />
              </div>
              <span className="header__date-sep">-</span>
              <div className="header__date-input-wrap">
                <input 
                  type="date" 
                  value={localFechaFin} 
                  onChange={(e) => setLocalFechaFin(e.target.value)}
                  className="header__date-input"
                  title="Fecha fin"
                />
              </div>
            </div>
            
            <div className="header__filter-actions">
              <button className="header__filter-btn" onClick={handleFilter}>
                Filtrar
              </button>
              <button className="header__clear-btn" onClick={handleClear} title="Limpiar filtros">
                Limpiar
              </button>
            </div>
          </div>
        ) : (
          <h1 className="header__title">{pageTitle}</h1>
        )}
      </div>
    </header>
  )
}
