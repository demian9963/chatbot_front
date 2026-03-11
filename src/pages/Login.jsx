import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Sparkles } from 'lucide-react'
import toast from 'react-hot-toast'
import useAuthStore from '../store/useAuthStore'
import { loginRequest } from '../api/auth'
import Button from '../components/ui/Button'
import './Login.css'

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuthStore()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email || !password) {
      toast.error('Completa todos los campos')
      return
    }
    setLoading(true)
    try {
      const { data } = await loginRequest(email, password)
      login(data.user, data.access_token)
      toast.success(`¡Bienvenido, ${data.user.nombre}!`)
      navigate('/')
    } catch (err) {
      const msg = err.response?.data?.detail || 'Error al iniciar sesión'
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      {/* Left: Branding */}
      <div className="login-branding">
        <div className="login-branding__content">
          <div className="login-branding__logo">A</div>
          <h1 className="login-branding__title">Aurelia</h1>
          <p className="login-branding__subtitle">
            Panel de administración de ventas
          </p>
          <div className="login-branding__feature">
            <Sparkles size={18} />
            <span>Gestiona tus ventas por WhatsApp desde un solo lugar</span>
          </div>
        </div>
        {/* Decorative orbs */}
        <div className="login-branding__orb login-branding__orb--1" />
        <div className="login-branding__orb login-branding__orb--2" />
        <div className="login-branding__orb login-branding__orb--3" />
      </div>

      {/* Right: Form */}
      <div className="login-form-side">
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="login-form__header">
            <h2 className="login-form__title">Iniciar Sesión</h2>
            <p className="login-form__subtitle">
              Ingresa tus credenciales para continuar
            </p>
          </div>

          <div className="login-form__field">
            <label htmlFor="login-email">Correo electrónico</label>
            <input
              id="login-email"
              type="email"
              placeholder="admin@aurelia.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </div>

          <div className="login-form__field">
            <label htmlFor="login-password">Contraseña</label>
            <div className="login-form__password-wrap">
              <input
                id="login-password"
                type={showPass ? 'text' : 'password'}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
              />
              <button
                type="button"
                className="login-form__eye"
                onClick={() => setShowPass(!showPass)}
                aria-label={showPass ? 'Ocultar contraseña' : 'Mostrar contraseña'}
              >
                {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            loading={loading}
          >
            Iniciar Sesión
          </Button>

          <p className="login-form__hint">
            Demo: admin@aurelia.com / admin123
          </p>
        </form>
      </div>
    </div>
  )
}
