import './Card.css'

export default function Card({ title, value, subtitle, icon: Icon, gradient, onClick, className = '' }) {
  return (
    <div
      className={`kpi-card ${className}`}
      style={gradient ? { '--card-gradient': gradient } : {}}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      <div className="kpi-card__header">
        <div className="kpi-card__info">
          <span className="kpi-card__title">{title}</span>
          <span className="kpi-card__value">{value}</span>
          {subtitle && <span className="kpi-card__subtitle">{subtitle}</span>}
        </div>
        {Icon && (
          <div className="kpi-card__icon">
            <Icon size={24} />
          </div>
        )}
      </div>
    </div>
  )
}
