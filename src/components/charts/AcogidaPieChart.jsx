import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts'
import { formatCurrency } from '../../utils/formatters'

const COLORS = ['#7c3aed', '#f59e0b', '#10b981', '#ec4899', '#3b82f6', '#14b8a6']

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload
    return (
      <div style={{
        background: '#16163a',
        border: '1px solid rgba(124, 58, 237, 0.3)',
        borderRadius: '8px',
        padding: '12px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.5)',
      }}>
        <p style={{ color: '#fff', fontSize: '0.85rem', fontWeight: 600, marginBottom: '4px' }}>
          {data.name}
        </p>
        <p style={{ color: '#cbd5e1', fontSize: '0.8rem' }}>
          Unidades: <b style={{ color: COLORS[payload[0].name.length % COLORS.length] }}>{data.value}</b>
        </p>
        <p style={{ color: '#cbd5e1', fontSize: '0.8rem' }}>
          Ingresos: <b>{formatCurrency(data.monto)}</b>
        </p>
      </div>
    )
  }
  return null
}

export default function AcogidaPieChart({ data = [] }) {
  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border-color)',
      borderRadius: 'var(--radius-lg)',
      padding: '24px',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      animation: 'fadeIn 0.5s ease forwards',
    }}>
      <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>
        Acogida de Campañas
      </h3>
      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '20px' }}>
        Distribución de ventas por volumen
      </p>

      {data.length === 0 ? (
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
          Sin datos para mostrar
        </div>
      ) : (
        <div style={{ flex: 1, minHeight: '280px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
                stroke="none"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend 
                verticalAlign="bottom" 
                height={36} 
                iconType="circle"
                wrapperStyle={{ fontSize: '0.75rem', color: '#94a3b8' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  )
}
