import { Link, Navigate, Outlet, useNavigate } from 'react-router-dom'

export function RutaProtegida() {
  const navigate = useNavigate()
  const token = localStorage.getItem('token')

  if (!token) {
    return <Navigate to="/login" replace />
  }

  function cerrarSesion() {
    localStorage.removeItem('token')
    navigate('/login')
  }

  return (
    <div>
      <nav className="flex items-center gap-4 border-b p-4">
        <Link to="/dashboard" className="text-blue-600">
          Salas
        </Link>
        <Link to="/my-bookings" className="text-blue-600">
          Mis reservas
        </Link>
        <button type="button" onClick={cerrarSesion} className="ml-auto rounded border px-3 py-1">
          Cerrar sesión
        </button>
      </nav>
      <main className="mx-auto max-w-3xl p-4">
        <Outlet />
      </main>
    </div>
  )
}
