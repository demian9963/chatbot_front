import api from './axios'

// ---------- MOCK DATA ----------
const MOCK_VENTAS = [
  { id: 1, cliente_nombre: 'María López', cliente_telefono: '+593991234567', producto: 'Pack Lettering Básico', monto: 15.00, url_comprobante: 'https://res.cloudinary.com/demo/image/upload/sample.jpg', estado: 'aprobada', fecha_venta: '2026-03-10T14:32:00', fecha_aprobacion: '2026-03-10T15:10:00' },
  { id: 2, cliente_nombre: 'Carlos Ruiz', cliente_telefono: '+593987654321', producto: 'Pack Lettering Premium', monto: 25.00, url_comprobante: 'https://res.cloudinary.com/demo/image/upload/sample.jpg', estado: 'pendiente', fecha_venta: '2026-03-11T09:15:00', fecha_aprobacion: null },
  { id: 3, cliente_nombre: 'Ana Torres', cliente_telefono: '+593976543210', producto: 'Pack Lettering Básico', monto: 15.00, url_comprobante: 'https://res.cloudinary.com/demo/image/upload/sample.jpg', estado: 'aprobada', fecha_venta: '2026-03-09T18:45:00', fecha_aprobacion: '2026-03-09T19:22:00' },
  { id: 4, cliente_nombre: 'Pedro Gómez', cliente_telefono: '+593965432109', producto: 'Pack Caligrafía', monto: 20.00, url_comprobante: 'https://res.cloudinary.com/demo/image/upload/sample.jpg', estado: 'rechazada', fecha_venta: '2026-03-08T11:20:00', fecha_rechazo: '2026-03-08T12:05:00', motivo_rechazo: 'Comprobante ilegible' },
  { id: 5, cliente_nombre: 'Lucía Fernández', cliente_telefono: '+593954321098', producto: 'Pack Lettering Premium', monto: 25.00, url_comprobante: 'https://res.cloudinary.com/demo/image/upload/sample.jpg', estado: 'pendiente', fecha_venta: '2026-03-11T10:30:00', fecha_aprobacion: null },
  { id: 6, cliente_nombre: 'Diego Morales', cliente_telefono: '+593943210987', producto: 'Pack Lettering Básico', monto: 15.00, url_comprobante: 'https://res.cloudinary.com/demo/image/upload/sample.jpg', estado: 'aprobada', fecha_venta: '2026-03-07T16:00:00', fecha_aprobacion: '2026-03-07T16:45:00' },
  { id: 7, cliente_nombre: 'Sofía Herrera', cliente_telefono: '+593932109876', producto: 'Pack Caligrafía', monto: 20.00, url_comprobante: 'https://res.cloudinary.com/demo/image/upload/sample.jpg', estado: 'aprobada', fecha_venta: '2026-03-06T09:00:00', fecha_aprobacion: '2026-03-06T09:30:00' },
  { id: 8, cliente_nombre: 'Andrés Vega', cliente_telefono: '+593921098765', producto: 'Pack Lettering Premium', monto: 25.00, url_comprobante: 'https://res.cloudinary.com/demo/image/upload/sample.jpg', estado: 'aprobada', fecha_venta: '2026-03-05T13:20:00', fecha_aprobacion: '2026-03-05T14:00:00' },
]

const MOCK_STATS = {
  total_ventas: 8,
  monto_total: 160.00,
  pendientes: 2,
  aprobadas: 5,
  rechazadas: 1,
  ventas_por_dia: [
    { fecha: '05 Mar', ventas: 1, monto: 25 },
    { fecha: '06 Mar', ventas: 1, monto: 20 },
    { fecha: '07 Mar', ventas: 1, monto: 15 },
    { fecha: '08 Mar', ventas: 1, monto: 20 },
    { fecha: '09 Mar', ventas: 1, monto: 15 },
    { fecha: '10 Mar', ventas: 1, monto: 15 },
    { fecha: '11 Mar', ventas: 2, monto: 50 },
  ]
}

// ---------- API FUNCTIONS (mock) ----------

export async function getVentas(params = {}) {
  // TODO: return api.get('/ventas/', { params })
  return new Promise((resolve) => {
    setTimeout(() => {
      let data = [...MOCK_VENTAS]
      if (params.estado) {
        data = data.filter(v => v.estado === params.estado)
      }
      if (params.buscar) {
        const q = params.buscar.toLowerCase()
        data = data.filter(v =>
          v.cliente_nombre.toLowerCase().includes(q) ||
          v.cliente_telefono.includes(q)
        )
      }
      resolve({ data })
    }, 500)
  })
}

export async function getVenta(id) {
  // TODO: return api.get(`/ventas/${id}`)
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const venta = MOCK_VENTAS.find(v => v.id === Number(id))
      if (venta) resolve({ data: venta })
      else reject({ response: { status: 404, data: { detail: 'Venta no encontrada' } } })
    }, 400)
  })
}

export async function aprobarVenta(id) {
  // TODO: return api.put(`/ventas/${id}/aprobar`)
  return new Promise((resolve) => {
    setTimeout(() => {
      const venta = MOCK_VENTAS.find(v => v.id === Number(id))
      if (venta) {
        venta.estado = 'aprobada'
        venta.fecha_aprobacion = new Date().toISOString()
      }
      resolve({ data: { message: 'Venta aprobada exitosamente' } })
    }, 600)
  })
}

export async function rechazarVenta(id, motivo = '') {
  // TODO: return api.put(`/ventas/${id}/rechazar`, { motivo })
  return new Promise((resolve) => {
    setTimeout(() => {
      const venta = MOCK_VENTAS.find(v => v.id === Number(id))
      if (venta) {
        venta.estado = 'rechazada'
        venta.fecha_rechazo = new Date().toISOString()
        venta.motivo_rechazo = motivo
      }
      resolve({ data: { message: 'Venta rechazada' } })
    }, 600)
  })
}

export async function getEstadisticas(periodo = '7d') {
  // TODO: return api.get('/ventas/estadisticas', { params: { periodo } })
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ data: MOCK_STATS })
    }, 400)
  })
}
