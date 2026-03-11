import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Search, Filter, Eye } from 'lucide-react'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Loader from '../components/ui/Loader'
import { getVentas } from '../api/ventas'
import { formatCurrency, formatDateTime, formatPhone } from '../utils/formatters'
import './Ventas.css'

const FILTROS_ESTADO = [
  { value: '', label: 'Todos' },
  { value: 'pendiente', label: 'Pendientes' },
  { value: 'aprobada', label: 'Aprobadas' },
  { value: 'rechazada', label: 'Rechazadas' },
]

export default function Ventas() {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const [ventas, setVentas] = useState([])
  const [loading, setLoading] = useState(true)
  const [buscar, setBuscar] = useState('')
  const [filtroEstado, setFiltroEstado] = useState(searchParams.get('estado') || '')

  useEffect(() => {
    loadVentas()
  }, [filtroEstado])

  const loadVentas = async () => {
    setLoading(true)
    try {
      const params = {}
      if (filtroEstado) params.estado = filtroEstado
      if (buscar) params.buscar = buscar
      const { data } = await getVentas(params)
      setVentas(data)
    } catch (err) {
      console.error('Error loading ventas:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (e) => {
    e.preventDefault()
    loadVentas()
  }

  const handleFiltro = (estado) => {
    setFiltroEstado(estado)
    if (estado) {
      setSearchParams({ estado })
    } else {
      setSearchParams({})
    }
  }

  return (
    <div className="ventas-page animate-fade-in">
      {/* Filters Bar */}
      <div className="ventas-filters">
        <div className="ventas-filters__tabs">
          {FILTROS_ESTADO.map(f => (
            <button
              key={f.value}
              className={`ventas-filters__tab ${filtroEstado === f.value ? 'ventas-filters__tab--active' : ''}`}
              onClick={() => handleFiltro(f.value)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <form className="ventas-filters__search" onSubmit={handleSearch}>
          <Search size={16} className="ventas-filters__search-icon" />
          <input
            type="text"
            placeholder="Buscar cliente o teléfono..."
            value={buscar}
            onChange={(e) => setBuscar(e.target.value)}
          />
        </form>
      </div>

      {/* Table */}
      {loading ? (
        <Loader text="Cargando ventas..." />
      ) : ventas.length === 0 ? (
        <div className="ventas-empty">
          <Filter size={48} />
          <p>No se encontraron ventas</p>
          <span>Intenta cambiar los filtros</span>
        </div>
      ) : (
        <div className="ventas-table-container">
          <table className="ventas-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Cliente</th>
                <th>Teléfono</th>
                <th>Producto</th>
                <th>Monto</th>
                <th>Fecha</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {ventas.map((venta, i) => (
                <tr
                  key={venta.id}
                  className="animate-fade-in"
                  style={{ animationDelay: `${i * 0.04}s` }}
                >
                  <td className="ventas-table__id">{venta.id}</td>
                  <td className="ventas-table__name">{venta.cliente_nombre}</td>
                  <td>{formatPhone(venta.cliente_telefono)}</td>
                  <td>{venta.producto}</td>
                  <td className="ventas-table__amount">{formatCurrency(venta.monto)}</td>
                  <td>{formatDateTime(venta.fecha_venta)}</td>
                  <td><Badge estado={venta.estado} /></td>
                  <td>
                    <Button
                      variant="outline-primary"
                      size="sm"
                      icon={Eye}
                      onClick={() => navigate(`/ventas/${venta.id}`)}
                    >
                      Ver
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Results count */}
      {!loading && ventas.length > 0 && (
        <div className="ventas-count">
          Mostrando {ventas.length} venta{ventas.length !== 1 ? 's' : ''}
        </div>
      )}
    </div>
  )
}
