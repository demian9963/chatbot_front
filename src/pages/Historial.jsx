import { useState, useEffect, useMemo } from 'react'
import { Filter, ArrowUpDown, TrendingDown, Type, ChevronLeft, ChevronRight } from 'lucide-react'
import Button from '../components/ui/Button'
import Loader from '../components/ui/Loader'
import { getVentas } from '../api/ventas'
import { formatCurrency } from '../utils/formatters'
import './Historial.css'

export default function Historial() {
  const [loading, setLoading] = useState(true)
  const [ventas, setVentas] = useState([])
  const [sortBy, setSortBy] = useState('monto') // 'campana' | 'monto'
  const [currentPage, setCurrentPage] = useState(1)
  const ITEMS_PER_PAGE = 10

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    setLoading(true)
    try {
      // Obtenemos todas las ventas para agruparlas
      const { data } = await getVentas()
      setVentas(data)
    } catch (err) {
      console.error('Error loading historial:', err)
    } finally {
      setLoading(false)
    }
  }

  // Función temporal de ayuda
  const getFechaLanzamiento = (campana) => {
    if (campana === 'Pack Lettering Premium') return '05 Mar 2026'
    if (campana === 'Pack Lettering Básico') return '01 Mar 2026'
    if (campana === 'Pack Caligrafía') return '15 Feb 2026'
    if (campana === 'Pack Acuarela') return '10 Mar 2026'
    if (campana === 'Pack Sketching') return '20 Feb 2026'
    if (campana === 'Pack Procreate Brushes') return '01 Mar 2026'
    if (campana === 'Pack Plantillas Notion') return '02 Mar 2026'
    if (campana === 'Pack Edición de Video') return '03 Mar 2026'
    if (campana === 'Pack Diseño Logos') return '04 Mar 2026'
    if (campana === 'Pack Branding Inicial') return '05 Mar 2026'
    if (campana === 'Pack Recursos Canva') return '06 Mar 2026'
    if (campana === 'Pack Fuentes Premium') return '07 Mar 2026'
    if (campana === 'Pack Fotografía') return '08 Mar 2026'
    if (campana === 'Pack Animación 2D') return '09 Mar 2026'
    if (campana === 'Pack Guiones Redes') return '11 Mar 2026'
    return '01 Ene 2026'
  }

  // Agrupar ventas por "producto" (campaña)
  const campanas = useMemo(() => {
    const grupos = ventas.reduce((acc, venta) => {
      const campanaNombre = venta.producto || 'Otros'
      if (!acc[campanaNombre]) {
        acc[campanaNombre] = {
          campana: campanaNombre,
          // Simulamos la descripción de los productos que entran en la campaña
          descripcion: `Colección de recursos y plantillas para ${campanaNombre.toLowerCase()}`,
          fechaLanzamiento: getFechaLanzamiento(campanaNombre),
          montoTotal: 0,
          ventasCount: 0
        }
      }
      acc[campanaNombre].montoTotal += venta.monto
      acc[campanaNombre].ventasCount += 1
      return acc
    }, {})

    let result = Object.values(grupos)

    // Ordenar de acuerdo a la selección
    if (sortBy === 'monto') {
      result.sort((a, b) => b.montoTotal - a.montoTotal) // Mayor a menor
    } else {
      result.sort((a, b) => a.campana.localeCompare(b.campana)) // A - Z
    }

    return result
  }, [ventas, sortBy])

  // Resetear paginación si se cambia el orden o se cargan nuevos datos
  useEffect(() => {
    setCurrentPage(1)
  }, [sortBy, ventas])

  // Obtener data de la página actual
  const totalPages = Math.ceil(campanas.length / ITEMS_PER_PAGE)
  
  const paginatedCampanas = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE
    return campanas.slice(start, start + ITEMS_PER_PAGE)
  }, [campanas, currentPage])

  return (
    <div className="historial-page animate-fade-in">
      {/* Filters / Sort Bar */}
      <div className="historial-controls">
        <div className="historial-controls__title">
          <h2>Historial de Campañas</h2>
          <p>Agrupación de ventas totales por producto/campaña</p>
        </div>

        <div className="historial-controls__sort">
          <span className="historial-controls__label">
            <ArrowUpDown size={16} />
            Ordenar por:
          </span>
          <div className="historial-sort-buttons">
            <button
              className={`historial-sort-btn ${sortBy === 'campana' ? 'active' : ''}`}
              onClick={() => setSortBy('campana')}
            >
              <Type size={14} />
              Campaña (A-Z)
            </button>
            <button
              className={`historial-sort-btn ${sortBy === 'monto' ? 'active' : ''}`}
              onClick={() => setSortBy('monto')}
            >
              <TrendingDown size={14} />
              Monto (Mayor a menor)
            </button>
          </div>
        </div>
      </div>

      {/* Table */}
      {loading ? (
        <Loader text="Cargando historial..." />
      ) : campanas.length === 0 ? (
        <div className="historial-empty">
          <Filter size={48} />
          <p>No se encontraron registros</p>
        </div>
      ) : (
        <div className="historial-table-container">
          <table className="historial-table">
            <thead>
              <tr>
                <th style={{ width: '25%' }}>Campaña</th>
                <th style={{ width: '40%' }}>Descripción (Productos incluidos)</th>
                <th style={{ width: '15%' }}>Lanzamiento</th>
                <th style={{ width: '20%', textAlign: 'right' }}>Monto Total</th>
              </tr>
            </thead>
            <tbody>
              {paginatedCampanas.map((c, i) => (
                <tr
                  key={c.campana}
                  className="animate-fade-in"
                  style={{ animationDelay: `${i * 0.05}s` }}
                >
                  <td className="historial-table__campana">
                    <span className="campana-name">{c.campana}</span>
                    <span className="campana-count">{c.ventasCount} ventas</span>
                  </td>
                  <td className="historial-table__desc">{c.descripcion}</td>
                  <td className="historial-table__date" style={{ color: 'var(--text-secondary)' }}>
                    {c.fechaLanzamiento}
                  </td>
                  <td className="historial-table__amount">
                    {formatCurrency(c.montoTotal)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {totalPages > 1 && (
            <div className="historial-pagination">
              <button 
                className="historial-page-btn"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(prev => prev - 1)}
              >
                <ChevronLeft size={16} />
                Anterior
              </button>
              <span className="historial-page-info">
                Página {currentPage} de {totalPages}
              </span>
              <button 
                className="historial-page-btn"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(prev => prev + 1)}
              >
                Siguiente
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
