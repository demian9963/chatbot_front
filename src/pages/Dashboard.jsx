import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { DollarSign, Clock, CheckCircle, XCircle, Eye } from 'lucide-react'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Loader from '../components/ui/Loader'
import SalesLineChart from '../components/charts/SalesLineChart'
import StatusPieChart from '../components/charts/StatusPieChart'
import { getEstadisticas, getVentas } from '../api/ventas'
import { formatCurrency, formatDateTime, formatPhone } from '../utils/formatters'
import './Dashboard.css'

export default function Dashboard() {
  const navigate = useNavigate()
  const [stats, setStats] = useState(null)
  const [pendientes, setPendientes] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    setLoading(true)
    try {
      const [statsRes, ventasRes] = await Promise.all([
        getEstadisticas('7d'),
        getVentas({ estado: 'pendiente' })
      ])
      setStats(statsRes.data)
      setPendientes(ventasRes.data)
    } catch (err) {
      console.error('Error loading dashboard:', err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <Loader text="Cargando dashboard..." />

  return (
    <div className="dashboard animate-fade-in">
      {/* KPI Cards */}
      <div className="dashboard__kpis">
        <Card
          title="Ingresos Totales"
          value={formatCurrency(stats?.monto_total || 0)}
          subtitle={`${stats?.total_ventas || 0} ventas totales`}
          icon={DollarSign}
        />
        <Card
          title="Pendientes"
          value={stats?.pendientes || 0}
          subtitle="Esperando aprobación"
          icon={Clock}
          onClick={() => navigate('/ventas?estado=pendiente')}
        />
        <Card
          title="Aprobadas"
          value={stats?.aprobadas || 0}
          subtitle="Entregadas con éxito"
          icon={CheckCircle}
        />
        <Card
          title="Rechazadas"
          value={stats?.rechazadas || 0}
          subtitle="Comprobantes inválidos"
          icon={XCircle}
        />
      </div>

      {/* Charts Row */}
      <div className="dashboard__charts">
        <div className="dashboard__chart-main">
          <SalesLineChart data={stats?.ventas_por_dia || []} />
        </div>
        <div className="dashboard__chart-side">
          <StatusPieChart
            aprobadas={stats?.aprobadas || 0}
            pendientes={stats?.pendientes || 0}
            rechazadas={stats?.rechazadas || 0}
          />
        </div>
      </div>

      {/* Pending Sales Table */}
      <div className="dashboard__recent">
        <div className="dashboard__recent-header">
          <div>
            <h3 className="dashboard__recent-title">Facturas Pendientes</h3>
            <p className="dashboard__recent-subtitle">Requieren tu aprobación</p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/ventas')}
          >
            Ver todas
          </Button>
        </div>

        {pendientes.length === 0 ? (
          <div className="dashboard__empty">
            <CheckCircle size={40} />
            <p>No tienes facturas pendientes 🎉</p>
          </div>
        ) : (
          <div className="dashboard__table-wrap">
            <table className="dashboard__table">
              <thead>
                <tr>
                  <th>Cliente</th>
                  <th>Teléfono</th>
                  <th>Producto</th>
                  <th>Monto</th>
                  <th>Fecha</th>
                  <th>Estado</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {pendientes.map((venta, i) => (
                  <tr key={venta.id} style={{ animationDelay: `${i * 0.05}s` }}>
                    <td className="dashboard__td-name">{venta.cliente_nombre}</td>
                    <td>{formatPhone(venta.cliente_telefono)}</td>
                    <td>{venta.producto}</td>
                    <td className="dashboard__td-amount">{formatCurrency(venta.monto)}</td>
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
      </div>
    </div>
  )
}
