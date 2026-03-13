import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, User, Phone, Package, Calendar, CheckCircle, XCircle, Image } from 'lucide-react'
import toast from 'react-hot-toast'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Modal from '../components/ui/Modal'
import Loader from '../components/ui/Loader'
import { getVenta, aprobarVenta, rechazarVenta } from '../api/ventas'
import { formatCurrency, formatDateTime, formatPhone } from '../utils/formatters'
import './VentaDetalle.css'

export default function VentaDetalle() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [venta, setVenta] = useState(null)
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState(false)
  const [showModal, setShowModal] = useState(null) // 'aprobar' | 'rechazar' | null
  const [motivoRechazo, setMotivoRechazo] = useState('')

  useEffect(() => {
    loadVenta()
  }, [id])

  const loadVenta = async () => {
    setLoading(true)
    try {
      const { data } = await getVenta(id)
      setVenta(data)
    } catch (err) {
      toast.error('Venta no encontrada')
      navigate('/historial')
    } finally {
      setLoading(false)
    }
  }

  const handleAprobar = async () => {
    setActionLoading(true)
    try {
      await aprobarVenta(id)
      toast.success('✅ Venta aprobada — el cliente ha sido notificado')
      setShowModal(null)
      setVenta(prev => ({ ...prev, estado: 'aprobada', fecha_aprobacion: new Date().toISOString() }))
    } catch (err) {
      toast.error('Error al aprobar la venta')
    } finally {
      setActionLoading(false)
    }
  }

  const handleRechazar = async () => {
    setActionLoading(true)
    try {
      await rechazarVenta(id, motivoRechazo)
      toast.success('Venta rechazada — el cliente ha sido notificado')
      setShowModal(null)
      setVenta(prev => ({
        ...prev,
        estado: 'rechazada',
        fecha_rechazo: new Date().toISOString(),
        motivo_rechazo: motivoRechazo
      }))
    } catch (err) {
      toast.error('Error al rechazar la venta')
    } finally {
      setActionLoading(false)
    }
  }

  if (loading) return <Loader text="Cargando detalle..." />
  if (!venta) return null

  const isPendiente = venta.estado === 'pendiente'

  return (
    <div className="venta-detalle animate-fade-in">
      {/* Back Button + Status */}
      <div className="venta-detalle__topbar">
        <Button
          variant="ghost"
          size="sm"
          icon={ArrowLeft}
          onClick={() => navigate('/historial')}
        >
          Volver al Historial
        </Button>
        <Badge estado={venta.estado} />
      </div>

      <div className="venta-detalle__grid">
        {/* Left Column: Info */}
        <div className="venta-detalle__info">
          <div className="venta-detalle__card">
            <h3 className="venta-detalle__section-title">Información del Cliente</h3>
            <div className="venta-detalle__fields">
              <div className="venta-detalle__field">
                <User size={16} />
                <div>
                  <span className="venta-detalle__label">Nombre</span>
                  <span className="venta-detalle__value">{venta.cliente_nombre}</span>
                </div>
              </div>
              <div className="venta-detalle__field">
                <Phone size={16} />
                <div>
                  <span className="venta-detalle__label">Teléfono</span>
                  <span className="venta-detalle__value">{formatPhone(venta.cliente_telefono)}</span>
                </div>
              </div>
              <div className="venta-detalle__field">
                <Package size={16} />
                <div>
                  <span className="venta-detalle__label">Producto</span>
                  <span className="venta-detalle__value">{venta.producto}</span>
                </div>
              </div>
              <div className="venta-detalle__field">
                <Calendar size={16} />
                <div>
                  <span className="venta-detalle__label">Fecha de venta</span>
                  <span className="venta-detalle__value">{formatDateTime(venta.fecha_venta)}</span>
                </div>
              </div>
            </div>

            <div className="venta-detalle__amount-row">
              <span>Monto</span>
              <span className="venta-detalle__amount">{formatCurrency(venta.monto)}</span>
            </div>

            {venta.estado === 'aprobada' && venta.fecha_aprobacion && (
              <div className="venta-detalle__status-info venta-detalle__status-info--approved">
                <CheckCircle size={16} />
                <span>Aprobada el {formatDateTime(venta.fecha_aprobacion)}</span>
              </div>
            )}

            {venta.estado === 'rechazada' && (
              <div className="venta-detalle__status-info venta-detalle__status-info--rejected">
                <XCircle size={16} />
                <div>
                  <span>Rechazada el {formatDateTime(venta.fecha_rechazo)}</span>
                  {venta.motivo_rechazo && (
                    <p className="venta-detalle__motivo">Motivo: {venta.motivo_rechazo}</p>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          {isPendiente && (
            <div className="venta-detalle__actions">
              <Button
                variant="success"
                size="lg"
                icon={CheckCircle}
                onClick={() => setShowModal('aprobar')}
                fullWidth
              >
                Aprobar Venta
              </Button>
              <Button
                variant="danger"
                size="lg"
                icon={XCircle}
                onClick={() => setShowModal('rechazar')}
                fullWidth
              >
                Rechazar Venta
              </Button>
            </div>
          )}
        </div>

        {/* Right Column: Comprobante */}
        <div className="venta-detalle__comprobante-section">
          <div className="venta-detalle__card">
            <h3 className="venta-detalle__section-title">
              <Image size={18} />
              Comprobante de Pago
            </h3>
            {venta.url_comprobante ? (
              <div className="venta-detalle__img-wrap">
                <img
                  src={venta.url_comprobante}
                  alt="Comprobante de pago"
                  className="venta-detalle__img"
                  onClick={() => window.open(venta.url_comprobante, '_blank')}
                />
                <p className="venta-detalle__img-hint">Click para ampliar</p>
              </div>
            ) : (
              <div className="venta-detalle__no-img">
                <Image size={48} />
                <p>No se adjuntó comprobante</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modal: Aprobar */}
      <Modal
        isOpen={showModal === 'aprobar'}
        onClose={() => setShowModal(null)}
        title="Confirmar Aprobación"
      >
        <div className="venta-detalle__modal-body">
          <p>¿Estás seguro de que deseas <strong>aprobar</strong> esta venta?</p>
          <p className="venta-detalle__modal-sub">
            El cliente <strong>{venta.cliente_nombre}</strong> recibirá un mensaje de confirmación
            y el link de descarga por WhatsApp.
          </p>
          <div className="venta-detalle__modal-actions">
            <Button variant="ghost" onClick={() => setShowModal(null)}>Cancelar</Button>
            <Button variant="success" onClick={handleAprobar} loading={actionLoading}>
              Sí, aprobar
            </Button>
          </div>
        </div>
      </Modal>

      {/* Modal: Rechazar */}
      <Modal
        isOpen={showModal === 'rechazar'}
        onClose={() => setShowModal(null)}
        title="Rechazar Venta"
      >
        <div className="venta-detalle__modal-body">
          <p>¿Estás seguro de que deseas <strong>rechazar</strong> esta venta?</p>
          <div className="venta-detalle__modal-field">
            <label>Motivo del rechazo (opcional)</label>
            <textarea
              rows={3}
              placeholder="Ej: Comprobante ilegible, monto incorrecto..."
              value={motivoRechazo}
              onChange={(e) => setMotivoRechazo(e.target.value)}
            />
          </div>
          <div className="venta-detalle__modal-actions">
            <Button variant="ghost" onClick={() => setShowModal(null)}>Cancelar</Button>
            <Button variant="danger" onClick={handleRechazar} loading={actionLoading}>
              Sí, rechazar
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
