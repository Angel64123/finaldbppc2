import { Navigate, Route, Routes } from 'react-router-dom'
import { Dashboard } from './pages/Dashboard'
import { Login } from './pages/Login'
import { MyBookings } from './pages/MyBookings'
import { Register } from './pages/Register'
import { RoomDetail } from './pages/RoomDetail'
import { RutaProtegida } from './RutaProtegida'

function App() {
  return (
    <Routes>
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />

      <Route element={<RutaProtegida />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/rooms/:id" element={<RoomDetail />} />
        <Route path="/my-bookings" element={<MyBookings />} />
      </Route>

      <Route path="/" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}

export default App
