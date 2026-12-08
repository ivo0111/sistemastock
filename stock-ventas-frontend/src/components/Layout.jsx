import { useState, useEffect } from 'react'
import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useStockBajo } from '../hooks/useStockBajo'

const ICONS = {
  home: (
    <>
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 9.5V21h14V9.5" />
    </>
  ),
  cart: (
    <>
      <circle cx="9" cy="20" r="1.4" />
      <circle cx="18" cy="20" r="1.4" />
      <path d="M2.5 3h2.2l2.2 11.2a1.8 1.8 0 0 0 1.8 1.4h8.8a1.8 1.8 0 0 0 1.8-1.4L21 7H6" />
    </>
  ),
  receipt: (
    <>
      <path d="M6 3h12a1 1 0 0 1 1 1v17l-3-2-2 2-2-2-2 2-2-2-3 2V4a1 1 0 0 1 1-1Z" />
      <path d="M9 8h6M9 12h6" />
    </>
  ),
  box: (
    <>
      <path d="M12 2.5 21 7v10l-9 4.5L3 17V7l9-4.5Z" />
      <path d="M3 7l9 4.5L21 7M12 11.5V21" />
    </>
  ),
  tag: (
    <>
      <path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L2.5 12.5V2.5h10l8.1 8.1a2 2 0 0 1 0 2.8Z" />
      <circle cx="7" cy="7" r="1.2" />
    </>
  ),
  upload: (
    <>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" />
    </>
  ),
  arrows: (
    <>
      <path d="M7 16V4M7 4 3.5 7.5M7 4l3.5 3.5M17 8v12M17 20l3.5-3.5M17 20l-3.5-3.5" />
    </>
  ),
  sliders: (
    <>
      <path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3" />
      <path d="M1.5 14h5M9.5 8h5M17.5 16h5" />
    </>
  ),
  truck: (
    <>
      <path d="M1 4h14v12H1z" />
      <path d="M15 8h4l3 3v5h-7" />
      <circle cx="5.5" cy="18.5" r="1.6" />
      <circle cx="18" cy="18.5" r="1.6" />
    </>
  ),
  bag: (
    <>
      <path d="M6 2.5 3.5 6v15a1 1 0 0 0 1 1h15a1 1 0 0 0 1-1V6L18 2.5H6Z" />
      <path d="M3.5 6h17M16 10a4 4 0 0 1-8 0" />
    </>
  ),
  file: (
    <>
      <path d="M14 2.5H6.5a1.5 1.5 0 0 0-1.5 1.5v16a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 20V7.5L14 2.5Z" />
      <path d="M14 2.5v5h5M8.5 13h7M8.5 17h7" />
    </>
  ),
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
    </>
  ),
  star: (
    <path d="m12 2.5 3 6.1 6.7 1-4.9 4.7 1.2 6.7L12 17.8 6 21l1.2-6.7L2.3 9.6l6.7-1 3-6.1Z" />
  ),
  wallet: (
    <>
      <path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H19a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5.5A2.5 2.5 0 0 1 3 17.5v-10Z" />
      <path d="M3 8h18M16 13h3" />
    </>
  ),
  shield: (
    <>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  chart: (
    <>
      <path d="M3 3v18h18" />
      <path d="m7 15 4-4 3 3 5-6" />
    </>
  ),
  key: (
    <>
      <circle cx="7.5" cy="15.5" r="4.5" />
      <path d="m11 12 9-9M17 6l3 3M14 9l3 3" />
    </>
  ),
  logout: (
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />
  ),
  menu: (
    <path d="M3 6h18M3 12h18M3 18h18" />
  ),
  close: (
    <path d="M6 6l12 12M18 6 6 18" />
  ),
  logo: (
    <>
      <path d="M12 2.5 21 7v10l-9 4.5L3 17V7l9-4.5Z" />
      <path d="M3 7l9 4.5L21 7" />
    </>
  ),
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

function tituloPara(path) {
  if (path === '/') return 'Dashboard'
  if (path === '/ventas/nueva') return 'Punto de venta'
  if (path === '/ventas') return 'Historial de ventas'
  if (path.startsWith('/ventas/')) return 'Detalle de venta'
  if (path === '/productos/importar') return 'Importar productos'
  if (path === '/productos/nuevo') return 'Nuevo producto'
  if (path.startsWith('/productos/')) return 'Editar producto'
  if (path === '/productos') return 'Productos'
  if (path === '/categorias') return 'Categorías'
  if (path === '/stock/movimientos') return 'Movimientos de stock'
  if (path === '/stock/ajuste') return 'Ajuste de stock'
  if (path === '/compras/importar') return 'Importar factura'
  if (path === '/compras/nueva') return 'Nueva compra'
  if (path.startsWith('/compras/')) return 'Detalle de compra'
  if (path === '/compras') return 'Compras'
  if (path === '/proveedores') return 'Proveedores'
  if (path === '/clientes') return 'Clientes'
  if (path === '/promociones') return 'Promociones'
  if (path === '/caja') return 'Caja'
  if (path === '/usuarios') return 'Usuarios'
  if (path === '/reportes') return 'Reportes'
  if (path === '/cambiar-password') return 'Cambiar contraseña'
  return 'Stock & Ventas'
}

function inicialesDe(nombre) {
  const partes = String(nombre || 'U').trim().split(/\s+/).filter(Boolean)
  return `${partes[0]?.[0] || 'U'}${partes[1]?.[0] || ''}`.toUpperCase()
}

export default function Layout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const { count } = useStockBajo(user)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  // En pantallas chicas el menú es un drawer: se cierra al navegar.
  useEffect(() => {
    setSidebarOpen(false)
  }, [location.pathname])

  // Bloquea el scroll del fondo y permite cerrar con Escape mientras está abierto.
  useEffect(() => {
    if (!sidebarOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    function handleKeyDown(e) {
      if (e.key === 'Escape') setSidebarOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [sidebarOpen])

  function handleLogout() {
    logout()
    navigate('/login')
  }

  const isAdmin = user?.rol === 'admin'
  const titulo = tituloPara(location.pathname)
  const fecha = new Date().toLocaleDateString('es-AR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })

  return (
    <div className="layout">
      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside id="sidebar" className={`sidebar${sidebarOpen ? ' open' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-brand">
            <span className="brand-mark">
              <Icon>{ICONS.logo}</Icon>
            </span>
            <span className="brand-text">
              <strong>Stock &amp; Ventas</strong>
              <small>Gestión comercial</small>
            </span>
          </div>
          <button
            type="button"
            className="sidebar-close"
            onClick={() => setSidebarOpen(false)}
            aria-label="Cerrar menú"
          >
            <Icon>{ICONS.close}</Icon>
          </button>
        </div>

        <nav
          className="sidebar-nav"
          onClick={e => { if (e.target.closest('a')) setSidebarOpen(false) }}
        >
          <div className="sidebar-section">General</div>
          <NavLink to="/" end className="sidebar-link">
            <Icon>{ICONS.home}</Icon>
            Dashboard
          </NavLink>

          <div className="sidebar-section">Ventas</div>
          <NavLink to="/ventas/nueva" className="sidebar-link">
            <Icon>{ICONS.cart}</Icon>
            Nueva Venta
          </NavLink>
          <NavLink to="/ventas" end className="sidebar-link">
            <Icon>{ICONS.receipt}</Icon>
            Historial de Ventas
          </NavLink>

          <div className="sidebar-section">Productos</div>
          <NavLink to="/productos" end className="sidebar-link">
            <Icon>{ICONS.box}</Icon>
            Productos
          </NavLink>
          {isAdmin && (
            <NavLink to="/categorias" className="sidebar-link">
              <Icon>{ICONS.tag}</Icon>
              Categorías
            </NavLink>
          )}
          {isAdmin && (
            <NavLink to="/productos/importar" className="sidebar-link">
              <Icon>{ICONS.upload}</Icon>
              Importar Productos
            </NavLink>
          )}

          <div className="sidebar-section">Stock</div>
          <NavLink to="/stock/movimientos" className="sidebar-link">
            <Icon>{ICONS.arrows}</Icon>
            Movimientos
          </NavLink>
          {isAdmin && (
            <NavLink to="/stock/ajuste" className="sidebar-link">
              <Icon>{ICONS.sliders}</Icon>
              Ajuste de Stock
            </NavLink>
          )}

          {isAdmin && (
            <>
              <div className="sidebar-section">Compras</div>
              <NavLink to="/compras" end className="sidebar-link">
                <Icon>{ICONS.bag}</Icon>
                Compras
              </NavLink>
              <NavLink to="/compras/nueva" className="sidebar-link">
                <Icon>{ICONS.truck}</Icon>
                Nueva Compra
              </NavLink>
              <NavLink to="/compras/importar" className="sidebar-link">
                <Icon>{ICONS.file}</Icon>
                Importar Factura
              </NavLink>
            </>
          )}

          <div className="sidebar-section">Otros</div>
          <NavLink to="/proveedores" className="sidebar-link">
            <Icon>{ICONS.truck}</Icon>
            Proveedores
          </NavLink>
          <NavLink to="/clientes" className="sidebar-link">
            <Icon>{ICONS.users}</Icon>
            Clientes
          </NavLink>
          {isAdmin && (
            <NavLink to="/promociones" className="sidebar-link">
              <Icon>{ICONS.star}</Icon>
              Promociones
            </NavLink>
          )}
          <NavLink to="/caja" className="sidebar-link">
            <Icon>{ICONS.wallet}</Icon>
            Caja
          </NavLink>
          {isAdmin && (
            <NavLink to="/usuarios" className="sidebar-link">
              <Icon>{ICONS.shield}</Icon>
              Usuarios
            </NavLink>
          )}
          {isAdmin && (
            <NavLink to="/reportes" className="sidebar-link">
              <Icon>{ICONS.chart}</Icon>
              Reportes
              {count > 0 && <span className="sidebar-badge">{count}</span>}
            </NavLink>
          )}
        </nav>

        <div className="sidebar-footer">
          <div className="user-card">
            <span className="avatar">{inicialesDe(user?.nombre)}</span>
            <span className="user-meta">
              <span className="user-name">{user?.nombre}</span>
              <span className="user-role">{user?.rol}</span>
            </span>
          </div>
          <button className="btn btn-sm btn-outline" onClick={() => navigate('/cambiar-password')}>
            <Icon>{ICONS.key}</Icon>
            Cambiar contraseña
          </button>
          <button className="btn btn-sm btn-outline" onClick={handleLogout}>
            <Icon>{ICONS.logout}</Icon>
            Cerrar sesión
          </button>
        </div>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button
              type="button"
              className="topbar-menu"
              onClick={() => setSidebarOpen(true)}
              aria-label="Abrir menú"
              aria-controls="sidebar"
              aria-expanded={sidebarOpen}
            >
              <Icon>{ICONS.menu}</Icon>
            </button>
            <span className="page-title">{titulo}</span>
          </div>
          <span className="topbar-date">{fecha}</span>
        </header>
        <main className="content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
