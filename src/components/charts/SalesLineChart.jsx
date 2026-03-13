import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { formatCurrency } from '../../utils/formatters'

const COLORS = ['#7c3aed', '#f59e0b', '#10b981', '#ec4899', '#3b82f6', '#14b8a6']

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null

  // Sort payload by value descending
  const sortedPayload = [...payload].sort((a, b) => b.value - a.value)

  return (
    <div style={{
      background: '#16163a',
      border: '1px solid rgba(124, 58, 237, 0.3)',
      borderRadius: '10px',
      padding: '12px 16px',
      boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
      minWidth: '180px'
    }}>
      <p style={{ color: '#94a3b8', fontSize: '0.8rem', marginBottom: 8, fontWeight: 600 }}>{label}</p>
      {sortedPayload.map((entry, index) => (
        <div key={`item-${index}`} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: entry.color }} />
            <span style={{ color: '#cbd5e1', fontSize: '0.75rem', maxWidth: '120px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {entry.name}
            </span>
          </div>
          <span style={{ color: entry.color, fontWeight: 700, fontSize: '0.85rem', marginLeft: 12 }}>
            {formatCurrency(entry.value)}
          </span>
        </div>
      ))}
    </div>
  )
}

export default function SalesLineChart({ data = [] }) {
  // Extraer todas las únicas campañas disponibles en el dataset
  const campaigns = Array.from(
    new Set(data.flatMap(d => Object.keys(d).filter(k => k !== 'fecha' && k !== 'total_general')))
  )

  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border-color)',
      borderRadius: 'var(--radius-lg)',
      padding: '24px',
      animation: 'fadeIn 0.5s ease forwards',
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '20px',
      }}>
        <div>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
             Evolución de Ingresos
          </h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
             Rendimiento por campaña ($)
          </p>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
          <defs>
            {campaigns.map((camp, index) => (
              <linearGradient key={`color-${index}`} id={`color-${index}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={COLORS[index % COLORS.length]} stopOpacity={0.4} />
                <stop offset="95%" stopColor={COLORS[index % COLORS.length]} stopOpacity={0} />
              </linearGradient>
            ))}
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(124,58,237,0.08)" vertical={false} />
          <XAxis
            dataKey="fecha"
            tick={{ fill: '#64748b', fontSize: 12 }}
            axisLine={{ stroke: 'rgba(124,58,237,0.1)' }}
            tickLine={false}
            dy={10}
          />
          <YAxis
            tick={{ fill: '#64748b', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(value) => `$${value}`}
            dx={-10}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(124,58,237,0.2)', strokeWidth: 2, strokeDasharray: '5 5' }} />
          
          {campaigns.map((camp, index) => (
            <Area
              key={camp}
              type="monotone"
              dataKey={camp}
              name={camp}
              stroke={COLORS[index % COLORS.length]}
              strokeWidth={2.5}
              fill={`url(#color-${index})`}
              dot={{ fill: COLORS[index % COLORS.length], strokeWidth: 0, r: 4 }}
              activeDot={{ r: 6, fill: COLORS[index % COLORS.length], strokeWidth: 0, stroke: '#fff', strokeWidth: 2 }}
              stackId="1" 
            />
          ))}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
