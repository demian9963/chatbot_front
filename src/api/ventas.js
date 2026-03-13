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
  { id: 9, cliente_nombre: 'Hugo Martín', cliente_telefono: '+593910987654', producto: 'Pack Acuarela', monto: 30.00, url_comprobante: 'https://res.cloudinary.com/demo/image/upload/sample.jpg', estado: 'aprobada', fecha_venta: '2026-03-11T16:20:00', fecha_aprobacion: '2026-03-11T16:40:00' },
  { id: 10, cliente_nombre: 'Carmen Silva', cliente_telefono: '+593901987653', producto: 'Pack Sketching', monto: 18.00, url_comprobante: 'https://res.cloudinary.com/demo/image/upload/sample.jpg', estado: 'aprobada', fecha_venta: '2026-03-10T11:00:00', fecha_aprobacion: '2026-03-10T11:30:00' },
  { id: 11, cliente_nombre: 'Juan Perez', cliente_telefono: '+593901923456', producto: 'Pack Caligrafía', monto: 20.00, url_comprobante: 'https://res.cloudinary.com/demo/image/upload/sample.jpg', estado: 'aprobada', fecha_venta: '2026-02-16T10:00:00', fecha_aprobacion: '2026-02-16T10:30:00' },
  { id: 12, cliente_nombre: 'Luis Gomez', cliente_telefono: '+593901923457', producto: 'Pack Caligrafía', monto: 20.00, url_comprobante: 'https://res.cloudinary.com/demo/image/upload/sample.jpg', estado: 'aprobada', fecha_venta: '2026-02-18T14:00:00', fecha_aprobacion: '2026-02-18T14:30:00' },
  { id: 13, cliente_nombre: 'Marta Diaz', cliente_telefono: '+593901923458', producto: 'Pack Sketching', monto: 18.00, url_comprobante: 'https://res.cloudinary.com/demo/image/upload/sample.jpg', estado: 'aprobada', fecha_venta: '2026-02-20T16:00:00', fecha_aprobacion: '2026-02-20T16:30:00' },
  { id: 14, cliente_nombre: 'Elena Rojo', cliente_telefono: '+593111222333', producto: 'Pack Procreate Brushes', monto: 12.00, url_comprobante: '', estado: 'aprobada', fecha_venta: '2026-03-01T10:00:00', fecha_aprobacion: '2026-03-01T10:30:00' },
  { id: 15, cliente_nombre: 'Jorge Paz', cliente_telefono: '+593222333444', producto: 'Pack Plantillas Notion', monto: 10.00, url_comprobante: '', estado: 'aprobada', fecha_venta: '2026-03-02T11:00:00', fecha_aprobacion: '2026-03-02T11:30:00' },
  { id: 16, cliente_nombre: 'Ana Paz', cliente_telefono: '+593333444555', producto: 'Pack Plantillas Notion', monto: 10.00, url_comprobante: '', estado: 'aprobada', fecha_venta: '2026-03-02T15:00:00', fecha_aprobacion: '2026-03-02T15:30:00' },
  { id: 17, cliente_nombre: 'Renato Ruiz', cliente_telefono: '+593444555666', producto: 'Pack Edición de Video', monto: 45.00, url_comprobante: '', estado: 'aprobada', fecha_venta: '2026-03-03T16:00:00', fecha_aprobacion: '2026-03-03T16:30:00' },
  { id: 18, cliente_nombre: 'Carlos Cima', cliente_telefono: '+593555666777', producto: 'Pack Diseño Logos', monto: 35.00, url_comprobante: '', estado: 'aprobada', fecha_venta: '2026-03-04T09:00:00', fecha_aprobacion: '2026-03-04T09:30:00' },
  { id: 19, cliente_nombre: 'Maria Loro', cliente_telefono: '+593666777888', producto: 'Pack Branding Inicial', monto: 50.00, url_comprobante: '', estado: 'aprobada', fecha_venta: '2026-03-05T10:00:00', fecha_aprobacion: '2026-03-05T10:30:00' },
  { id: 20, cliente_nombre: 'Luis Cruz', cliente_telefono: '+593777888999', producto: 'Pack Recursos Canva', monto: 15.00, url_comprobante: '', estado: 'aprobada', fecha_venta: '2026-03-06T12:00:00', fecha_aprobacion: '2026-03-06T12:30:00' },
  { id: 21, cliente_nombre: 'Diana Rey', cliente_telefono: '+593888999000', producto: 'Pack Fuentes Premium', monto: 20.00, url_comprobante: '', estado: 'aprobada', fecha_venta: '2026-03-07T14:00:00', fecha_aprobacion: '2026-03-07T14:30:00' },
  { id: 22, cliente_nombre: 'Omar Sol', cliente_telefono: '+593999000111', producto: 'Pack Fotografía', monto: 30.00, url_comprobante: '', estado: 'aprobada', fecha_venta: '2026-03-08T15:00:00', fecha_aprobacion: '2026-03-08T15:30:00' },
  { id: 23, cliente_nombre: 'Leo Mar', cliente_telefono: '+593000111222', producto: 'Pack Animación 2D', monto: 40.00, url_comprobante: '', estado: 'aprobada', fecha_venta: '2026-03-09T18:00:00', fecha_aprobacion: '2026-03-09T18:30:00' },
  { id: 24, cliente_nombre: 'Sara Luz', cliente_telefono: '+593123123123', producto: 'Pack Animación 2D', monto: 40.00, url_comprobante: '', estado: 'aprobada', fecha_venta: '2026-03-10T10:00:00', fecha_aprobacion: '2026-03-10T10:30:00' },
  { id: 25, cliente_nombre: 'Juan Nube', cliente_telefono: '+593321321321', producto: 'Pack Guiones Redes', monto: 22.00, url_comprobante: '', estado: 'aprobada', fecha_venta: '2026-03-11T12:00:00', fecha_aprobacion: '2026-03-11T12:30:00' }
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
      if (params.campana) {
        data = data.filter(v => v.producto === params.campana)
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

export async function getEstadisticas(periodo = '7d', campana = null, fechaInicio = null, fechaFin = null) {
  // TODO: return api.get('/ventas/estadisticas', { params: { periodo, campana, fecha_inicio, fecha_fin } })
  return new Promise((resolve) => {
    setTimeout(() => {
      let data = [...MOCK_VENTAS]
      if (campana) {
        data = data.filter(v => v.producto === campana)
      }
      if (fechaInicio) {
        data = data.filter(v => new Date(v.fecha_venta) >= new Date(fechaInicio))
      }
      if (fechaFin) {
        // sum 1 day to include the end date fully
        const end = new Date(fechaFin)
        end.setDate(end.getDate() + 1)
        data = data.filter(v => new Date(v.fecha_venta) < end)
      }
      
      let fechaLanzamiento = '01 Ene 2026'
      let descripcion = 'Colección de recursos creativos'
      let costo = 0

      if (campana === 'Pack Lettering Premium') { fechaLanzamiento = '05 Mar 2026'; costo = 25; descripcion = 'El pack intensivo completo de lettering digital' }
      if (campana === 'Pack Lettering Básico') { fechaLanzamiento = '01 Mar 2026'; costo = 15; descripcion = 'Módulo básico para aprender trazos iniciales' }
      if (campana === 'Pack Caligrafía') { fechaLanzamiento = '15 Feb 2026'; costo = 20; descripcion = 'Hojas de práctica y reglas de caligrafía' }
      if (campana === 'Pack Acuarela') { fechaLanzamiento = '10 Mar 2026'; costo = 30; descripcion = 'Pinceles de acuarela y fondos' }
      if (campana === 'Pack Sketching') { fechaLanzamiento = '20 Feb 2026'; costo = 18; descripcion = 'Bocetos y sombras guiadas' }
      if (campana === 'Pack Procreate Brushes') { fechaLanzamiento = '01 Mar 2026'; costo = 12; descripcion = 'Pinceles de alta calidad para Procreate' }
      if (campana === 'Pack Plantillas Notion') { fechaLanzamiento = '02 Mar 2026'; costo = 10; descripcion = 'Organiza tu vida con Notion' }
      if (campana === 'Pack Edición de Video') { fechaLanzamiento = '03 Mar 2026'; costo = 45; descripcion = 'Luts y transiciones' }
      if (campana === 'Pack Diseño Logos') { fechaLanzamiento = '04 Mar 2026'; costo = 35; descripcion = 'Vectores y guías para creación de marcas' }
      if (campana === 'Pack Branding Inicial') { fechaLanzamiento = '05 Mar 2026'; costo = 50; descripcion = 'Paletas y tipografías' }
      if (campana === 'Pack Recursos Canva') { fechaLanzamiento = '06 Mar 2026'; costo = 15; descripcion = 'Plantillas drag & drop' }
      if (campana === 'Pack Fuentes Premium') { fechaLanzamiento = '07 Mar 2026'; costo = 20; descripcion = 'Fuentes con licencia comercial' }
      if (campana === 'Pack Fotografía') { fechaLanzamiento = '08 Mar 2026'; costo = 30; descripcion = 'Presets de Lightroom' }
      if (campana === 'Pack Animación 2D') { fechaLanzamiento = '09 Mar 2026'; costo = 40; descripcion = 'Rigging básico para After Effects' }
      if (campana === 'Pack Guiones Redes') { fechaLanzamiento = '11 Mar 2026'; costo = 22; descripcion = 'Hooks y CTA exitosos' }
      if (!campana) fechaLanzamiento = 'Variado'

      // Analizar "mayor acogida"
      const ventasPorCampana = data.reduce((acc, v) => {
        if (!acc[v.producto]) acc[v.producto] = { cantidad: 0, monto: 0 }
        acc[v.producto].cantidad += 1
        acc[v.producto].monto += v.monto
        return acc
      }, {})

      let campana_estrella = 'N/A'
      let acogida_pie = []
      let top5Nombres = []

      if (Object.keys(ventasPorCampana).length > 0) {
        campana_estrella = Object.keys(ventasPorCampana).reduce((a, b) => ventasPorCampana[a].cantidad > ventasPorCampana[b].cantidad ? a : b)
        
        // Ordenar todas las campañas por ingresos y sacar el Top 5
        const ordenadasPorMonto = Object.entries(ventasPorCampana)
          .sort((a, b) => b[1].monto - a[1].monto)

        const top5 = ordenadasPorMonto.slice(0, 5)
        const restantes = ordenadasPorMonto.slice(5)

        top5Nombres = top5.map(t => t[0])

        acogida_pie = top5.map(([name, vals]) => ({ name, value: vals.cantidad, monto: vals.monto }))
        
        if (restantes.length > 0) {
          const restCantidad = restantes.reduce((acc, curr) => acc + curr[1].cantidad, 0)
          const restMonto = restantes.reduce((acc, curr) => acc + curr[1].monto, 0)
          acogida_pie.push({ name: 'Otras Campañas', value: restCantidad, monto: restMonto })
        }
      }

      const stats = {
        fecha_lanzamiento: fechaLanzamiento,
        descripcion: descripcion,
        costo_producto: costo,
        campana_estrella: campana_estrella,
        acogida_pie: acogida_pie,
        total_ventas: data.length,
        monto_total: data.reduce((acc, v) => acc + v.monto, 0),
        pendientes: data.filter(v => v.estado === 'pendiente').length,
        aprobadas: data.filter(v => v.estado === 'aprobada').length,
        rechazadas: data.filter(v => v.estado === 'rechazada').length,
        ventas_por_dia: []
      }

      // Agrupamos dinámicamente las ventas por fecha y campaña para el gráfico
      const agrupado = data.reduce((acc, v) => {
        // Tomamos formato MM-DD
        const parts = v.fecha_venta.split('T')[0].split('-')
        const shortDate = `${parts[2]}/${parts[1]}`
        const realDate = v.fecha_venta.split('T')[0] // ej. "2026-03-10"
        
        if (!acc[shortDate]) {
          acc[shortDate] = { fecha: shortDate, total_general: 0, _orden: realDate }
        }
        
        // Identificaremos si este producto está en el top 5 para el gráfico
        let iterProducto = v.producto
        // Si no se ha filtrado por una campaña en particular y top5Nombres tiene datos
        if (!campana && top5Nombres.length > 0 && !top5Nombres.includes(v.producto)) {
          iterProducto = 'Otras Campañas'
        }
        
        if (!acc[shortDate][iterProducto]) {
          acc[shortDate][iterProducto] = 0
        }
        
        // Sumamos el monto por campaña
        acc[shortDate][iterProducto] += v.monto
        acc[shortDate].total_general += v.monto
        
        return acc
      }, {})

      const sortedData = Object.values(agrupado).sort((a,b) => a._orden.localeCompare(b._orden))
      sortedData.forEach(item => delete item._orden)
      stats.ventas_por_dia = sortedData

      resolve({ data: stats })
    }, 400)
  })
}
