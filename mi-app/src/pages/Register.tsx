import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { register } from '../api'
import { CampoTexto } from '../components/CampoTexto'

interface ErroresRegistro {
  name?: string
  email?: string
  password?: string
}

function validar(name: string, email: string, password: string): ErroresRegistro {
  const errores: ErroresRegistro = {}
  const nombreLimpio = name.trim()
  const emailLimpio = email.trim()

  if (nombreLimpio.length === 0 || nombreLimpio.length > 100) {
    errores.name = 'El nombre es obligatorio y de hasta 100 caracteres'
  }
  if (!/^\S+@\S+\.\S+$/.test(emailLimpio)) {
    errores.email = 'Ingresa un correo válido'
  }
  if (password.length < 8 || password.length > 72) {
    errores.password = 'La contraseña debe tener entre 8 y 72 caracteres'
  }
  return errores
}

export function Register() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errores, setErrores] = useState<ErroresRegistro>({})
  const [errorApi, setErrorApi] = useState('')
  const [enviando, setEnviando] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setErrorApi('')

    const nuevos = validar(name, email, password)
    setErrores(nuevos)
    if (Object.keys(nuevos).length > 0) return

    setEnviando(true)
    try {
      await register(name.trim(), email.trim(), password)
      navigate('/login')
    } catch (err: any) {
      setErrorApi(err.response?.data?.message ?? 'No se pudo completar el registro')
    } finally {
      setEnviando(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mx-auto flex max-w-sm flex-col gap-3 p-4">
      <h1 className="text-2xl font-bold">Registro</h1>

      <CampoTexto id="name" label="Nombre" value={name} onChange={setName} error={errores.name} />
      <CampoTexto
        id="email"
        label="Correo"
        type="email"
        value={email}
        onChange={setEmail}
        error={errores.email}
      />
      <CampoTexto
        id="password"
        label="Contraseña"
        type="password"
        value={password}
        onChange={setPassword}
        error={errores.password}
      />

      {errorApi && <p className="text-red-600">{errorApi}</p>}

      <button
        type="submit"
        disabled={enviando}
        className="rounded bg-blue-600 p-2 text-white disabled:opacity-50"
      >
        {enviando ? 'Registrando...' : 'Registrarse'}
      </button>

      <p>
        ¿Ya tienes cuenta?{' '}
        <Link to="/login" className="text-blue-600">
          Inicia sesión
        </Link>
      </p>
    </form>
  )
}
