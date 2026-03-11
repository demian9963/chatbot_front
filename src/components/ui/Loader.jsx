export default function Loader({ size = 40, text = 'Cargando...' }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '16px',
      padding: '48px',
      width: '100%',
    }}>
      <div style={{
        width: size,
        height: size,
        border: '3px solid rgba(124, 58, 237, 0.15)',
        borderTopColor: 'var(--accent-purple)',
        borderRadius: '50%',
        animation: 'spin 0.8s linear infinite',
      }} />
      {text && (
        <span style={{
          fontSize: '0.85rem',
          color: 'var(--text-muted)',
          fontWeight: 500,
        }}>
          {text}
        </span>
      )}
    </div>
  )
}
