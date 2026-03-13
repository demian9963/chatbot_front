import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { DollarSign, Package, Calendar, Tag, Star, AlignLeft } from 'lucide-react'
import Card from '../components/ui/Card'
import Loader from '../components/ui/Loader'
import SalesLineChart from '../components/charts/SalesLineChart'
import AcogidaPieChart from '../components/charts/AcogidaPieChart'
import { getEstadisticas } from '../api/ventas'
import { formatCurrency } from '../utils/formatters'
import useAppStore from '../store/useAppStore'
import './Dashboard.css'

export default function Dashboard() {
  const { campanaActual, fechaInicio, fechaFin } = useAppStore()
  const navigate = useNavigate()
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [campanaActual, fechaInicio, fechaFin])

  const loadData = async () => {
    setLoading(true)
    try {
      const filtroCampana = (!campanaActual || campanaActual === 'Todos los productos') ? null : campanaActual
      const statsRes = await getEstadisticas('7d', filtroCampana, fechaInicio, fechaFin)
      setStats(statsRes.data)
    } catch (err) {
      console.error('Error loading dashboard:', err)
    } finally {
      setLoading(false)
    }
  }

  const isSpecific = campanaActual && campanaActual !== 'Todos los productos'

  if (loading) return <Loader text="Cargando dashboard..." />

  return (
    <div className="dashboard animate-fade-in">
      {isSpecific ? (
        <>
          <div className="dashboard__kpis">
            <Card title="Ingresos Totales" value={formatCurrency(stats?.monto_total || 0)} subtitle={`${stats?.total_ventas || 0} compras`} icon={DollarSign} />
            <Card title="Unidades Vendidas" value={stats?.total_ventas || 0} subtitle="Total productos" icon={Package} />
            <Card title="Lanzamiento" value={stats?.fecha_lanzamiento || 'N/A'} subtitle="Fecha oficial" icon={Calendar} />
            <Card title="Costo Unitario" value={formatCurrency(stats?.costo_producto || 0)} subtitle="Precio de venta" icon={Tag} />
          </div>
          
          <div className="dashboard__specs-card animate-fade-in" style={{
            background: 'var(--bg-card)', padding: '24px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)', marginTop: '20px'
          }}>
            <h3 style={{ display:'flex', gap:'8px', alignItems:'center', fontSize: '1.2rem', color: 'var(--text-primary)', marginBottom: '12px' }}>
              <AlignLeft size={20} className="text-accent" style={{color: 'var(--accent-purple)'}} />
              Descripción de la campaña
            </h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>
              {stats?.descripcion}
            </p>
          </div>
        </>
      ) : (
        <>
          <div className="dashboard__kpis">
            <Card title="Ingresos Globales" value={formatCurrency(stats?.monto_total || 0)} subtitle={`${stats?.total_ventas || 0} ventas totales`} icon={DollarSign} />
            <Card title="Campaña Estrella" value={stats?.campana_estrella || 'N/A'} subtitle="Mayor cantidad vendida" icon={Star} />
            <Card title="Acogida Global" value={stats?.total_ventas || 0} subtitle="Total de unidades conjuntas" icon={Package} />
          </div>
          
          <div className="dashboard__charts" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 'var(--space-lg)' }}>
            <div style={{ minWidth: 0 }}>
              <SalesLineChart data={stats?.ventas_por_dia || []} />
            </div>
            <div style={{ minWidth: 0 }}>
              <AcogidaPieChart data={stats?.acogida_pie || []} />
            </div>
          </div>
        </>
      )}
    </div>
  )
}
