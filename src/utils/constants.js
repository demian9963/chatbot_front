export const ESTADOS = {
  PENDIENTE: 'pendiente',
  APROBADA: 'aprobada',
  RECHAZADA: 'rechazada',
}

export const ESTADO_CONFIG = {
  pendiente: { label: 'Pendiente', color: 'var(--status-pending)', bg: 'var(--status-pending-bg)', icon: 'Clock' },
  aprobada: { label: 'Aprobada', color: 'var(--status-approved)', bg: 'var(--status-approved-bg)', icon: 'CheckCircle' },
  rechazada: { label: 'Rechazada', color: 'var(--status-rejected)', bg: 'var(--status-rejected-bg)', icon: 'XCircle' },
}

export const ROUTES = {
  LOGIN: '/login',
  DASHBOARD: '/',
  VENTAS: '/ventas',
  VENTA_DETALLE: '/ventas/:id',
}
