import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'

const COLORS = {
  aprobada: '#22c55e',
  pendiente: '#eab308',
  rechazada: '#ef4444',
}

const LABELS = {
  aprobada: 'Aprobadas',
  pendiente: 'Pendientes',
  rechazada: 'Rechazadas',
}

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  const item = payload[0]
  return (
    <div style={{
      background: '#16163a',
      border: '1px solid rgba(124, 58, 237, 0.3)',
      borderRadius: '10px',
      padding: '10px 14px',
      boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
    }}>
      <p style={{ color: item.payload.fill, fontWeight: 700, fontSize: '0.9rem' }}>
        {item.name}: {item.value}
      </p>
    </div>
  )
}

export default function StatusPieChart({ aprobadas = 0, pendientes = 0, rechazadas = 0 }) {
  const data = [
    { name: LABELS.aprobada, value: aprobadas, fill: COLORS.aprobada },
    { name: LABELS.pendiente, value: pendientes, fill: COLORS.pendiente },
    { name: LABELS.rechazada, value: rechazadas, fill: COLORS.rechazada },
  ].filter(d => d.value > 0)

  if (data.length === 0) {
    return (
      <div style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--radius-lg)',
        padding: '24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: 280,
        color: 'var(--text-muted)',
        fontSize: '0.85rem',
      }}>
        Sin datos disponibles
      </div>
    )
  }

  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border-color)',
      borderRadius: 'var(--radius-lg)',
      padding: '24px',
      animation: 'fadeIn 0.5s ease forwards',
    }}>
      <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>
        Estado de Ventas
      </h3>
      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 16 }}>
        Distribución por estado
      </p>

      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={85}
            paddingAngle={4}
            dataKey="value"
            stroke="none"
          >
            {data.map((entry, index) => (
              <Cell key={index} fill={entry.fill} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend
            verticalAlign="bottom"
            iconType="circle"
            iconSize={8}
            formatter={(value) => (
              <span style={{ color: '#cbd5e1', fontSize: '0.78rem' }}>{value}</span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
