import { useState, useEffect } from 'react'
import { get } from '../api/client'
import { useAuth } from '../context/AuthContext'
import { Link, useNavigate } from 'react-router-dom'
import { useStockBajo } from '../hooks/useStockBajo'

// AAAA-MM-DD según la zona del negocio (UTC-3). toISOString() usa UTC y a las
// 21:00 ya es "mañana": el backend interpreta desde/hasta como día local.
function fechaLocal(d = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Argentina/Buenos_Aires' }).format(d)
}

function Icon({ children }) {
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
      {children}
    </svg>
  )
}

export default function Dashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [stats, setStats] = useState(null)
  const { stockBajo } = useStockBajo(user)
  const [caja, setCaja] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      try {
        const [ventasHoy, cajaActual] = await Promise.allSettled([
          get('/reportes/ventas', { desde: fechaLocal(), hasta: fechaLocal() }),
          get('/caja/actual'),
        ])
        if (ventasHoy.status === 'fulfilled') setStats(ventasHoy.value)
        if (cajaActual.status === 'fulfilled') setCaja(cajaActual.value)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  if (loading) return <div className="loading">Cargando dashboard...</div>

  return (
    <div>
      <div className="page-header">
        <div>
          <h2 className="page-heading">Hola, {user?.nombre}</h2>
          <p className="page-subtitle">
            {new Date().toLocaleDateString('es-AR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
      </div>

      <div className="grid-4 mb-4">
        <div className="stat-card">
          <div className="stat-card-top">
            <span className="stat-label">Ventas Hoy</span>
            <span className="stat-icon stat-icon-primary">
              <Icon>
                <path d="M12 2v20M17 5.5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H7" />
              </Icon>
            </span>
          </div>
          <div className="stat-value">
            {stats?.data?.length > 0
              ? `$${stats.data.reduce((s, r) => s + Number(r.total), 0).toLocaleString('es-AR')}`
              : '$0'}
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-card-top">
            <span className="stat-label">Ventas Realizadas</span>
            <span className="stat-icon stat-icon-info">
              <Icon>
                <path d="M5 3h14a1 1 0 0 1 1 1v17l-4-2.5L12 21l-4-2.5L4 21V4a1 1 0 0 1 1-1Z" />
                <path d="M8.5 8h7M8.5 12h7" />
              </Icon>
            </span>
          </div>
          <div className="stat-value">
            {stats?.data?.length > 0
              ? stats.data.reduce((s, r) => s + Number(r.cantidadVentas), 0)
              : 0}
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-card-top">
            <span className="stat-label">Stock Bajo</span>
            <span className="stat-icon stat-icon-danger">
              <Icon>
                <path d="M12 3 2.8 19h18.4L12 3Z" />
                <path d="M12 9v4M12 16.5v.5" />
              </Icon>
            </span>
          </div>
          <div className="stat-value" style={{ color: stockBajo.length > 0 ? 'var(--danger)' : 'var(--success)' }}>
            {stockBajo.length}
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-card-top">
            <span className="stat-label">Caja</span>
            <span className="stat-icon stat-icon-success">
              <Icon>
                <path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H19a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5.5A2.5 2.5 0 0 1 3 17.5v-10Z" />
                <path d="M3 8h18M16 13h3" />
              </Icon>
            </span>
          </div>
          <div className="stat-value" style={{ fontSize: 22 }}>
            {caja?.abierta ? `$${Number(caja.totalEsperadoHastaAhora || 0).toLocaleString('es-AR')}` : 'Cerrada'}
          </div>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-header">
            <span className="card-title">Productos con Stock Bajo</span>
            <Link to="/productos" className="btn btn-sm btn-outline">Ver todos</Link>
          </div>
          {stockBajo.length === 0 ? (
            <div className="empty-state">No hay productos con stock bajo.</div>
          ) : (
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Producto</th>
                    <th>SKU</th>
                    <th>Stock</th>
                    <th>Mínimo</th>
                  </tr>
                </thead>
                <tbody>
                  {stockBajo.slice(0, 10).map(p => (
                    <tr key={p.id}>
                      <td>{p.nombre}</td>
                      <td>{p.sku}</td>
                      <td><span className="badge badge-danger">{p.stock_actual}</span></td>
                      <td>{p.stock_minimo}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="card">
          <div className="card-header">
            <span className="card-title">Acciones Rápidas</span>
          </div>
          <div className="quick-actions">
            <button className="btn btn-primary" onClick={() => navigate('/ventas/nueva')}>
              Nueva Venta (POS)
            </button>
            <button className="btn btn-success" onClick={() => navigate('/compras/nueva')}>
              Registrar Compra
            </button>
            <button className="btn btn-outline" onClick={() => navigate('/stock/ajuste')}>
              Ajustar Stock
            </button>
            <button className="btn btn-outline" onClick={() => navigate('/caja')}>
              {caja?.abierta ? 'Cerrar Caja' : 'Abrir Caja'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
