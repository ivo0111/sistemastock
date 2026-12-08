import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function LogoIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 2.5 21 7v10l-9 4.5L3 17V7l9-4.5Z" />
      <path d="M3 7l9 4.5L21 7" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m5 12 5 5 9-9" />
    </svg>
  )
}

export default function Login() {
  const [usuario, setUsuario] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login, user } = useAuth()
  const navigate = useNavigate()

  if (user) return <Navigate to={user.debeCambiarPassword ? '/cambiar-password' : '/'} replace />

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await login(usuario, password)
      navigate('/', { replace: true })
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <aside className="login-aside">
          <div>
            <div className="login-brand">
              <span className="brand-mark">
                <LogoIcon />
              </span>
              Stock &amp; Ventas
            </div>

            <h2 style={{ marginTop: 34 }}>Todo tu comercio, en un solo lugar.</h2>
            <p>Ventas, inventario, caja y compras con una experiencia simple y ordenada.</p>

            <ul className="login-features">
              <li><span className="dot"><CheckIcon /></span> Punto de venta ágil y control de caja</li>
              <li><span className="dot"><CheckIcon /></span> Inventario con movimientos auditados</li>
              <li><span className="dot"><CheckIcon /></span> Compras, reportes y facturación</li>
            </ul>
          </div>

          <div className="login-aside-footer">
            © {new Date().getFullYear()} Sistema de Stock y Ventas
          </div>
        </aside>

        <div className="login-form-panel">
          <h1>Bienvenido</h1>
          <p className="login-subtitle">Ingresá con tu usuario para continuar.</p>

          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Usuario</label>
              <input
                className="form-control"
                value={usuario}
                onChange={e => setUsuario(e.target.value)}
                placeholder="Tu usuario"
                autoComplete="username"
                autoFocus
                required
              />
            </div>
            <div className="form-group">
              <label>Contraseña</label>
              <input
                className="form-control"
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Tu contraseña"
                autoComplete="current-password"
                required
              />
            </div>
            <button className="btn btn-primary" disabled={loading}>
              {loading ? 'Ingresando...' : 'Ingresar'}
            </button>
          </form>

          <p className="login-hint">Acceso seguro · Sistema local</p>
        </div>
      </div>
    </div>
  )
}
