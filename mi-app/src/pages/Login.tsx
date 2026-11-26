import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { login } from '../api'
import { CampoTexto } from '../components/CampoTexto'

export function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [enviando, setEnviando] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setEnviando(true)
    try {
      const token = await login(email.trim(), password)
      localStorage.setItem('token', token)
      navigate('/dashboard')
    } catch (err: any) {
      setError(err.response?.data?.message ?? 'No se pudo iniciar sesión')
    } finally {
      setEnviando(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mx-auto flex max-w-sm flex-col gap-3 p-4">
      <h1 className="text-2xl font-bold">Iniciar sesión</h1>

      <CampoTexto id="email" label="Correo" type="email" value={email} onChange={setEmail} />
      <CampoTexto
        id="password"
        label="Contraseña"
        type="password"
        value={password}
        onChange={setPassword}
      />

      {error && <p className="text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={enviando}
        className="rounded bg-blue-600 p-2 text-white disabled:opacity-50"
      >
        {enviando ? 'Ingresando...' : 'Ingresar'}
      </button>

      <p>
        ¿No tienes cuenta?{' '}
        <Link to="/register" className="text-blue-600">
          Regístrate
        </Link>
      </p>
    </form>
  )
}
