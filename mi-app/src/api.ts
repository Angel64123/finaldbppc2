import axios from 'axios'
import type { PageResponse, Location } from './types'

const api = axios.create({
  baseURL: 'https://aulasoporte-api.aaron-navarro.workers.dev/api',
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const esAuth = error.config?.url?.startsWith('/auth/')
    if (error.response?.status === 401 && !esAuth) {
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  },
)

export async function register(name: string, email: string, password: string) {
  const response = await api.post('/auth/register', { name, email, password })
  return response.data
}

export async function login(email: string, password: string) {
  const response = await api.post('/auth/login', { email, password })
  return response.data.token as string
}

export async function getLocations(page: number, size: number) {
  const response = await api.get<PageResponse<Location>>('/rooms', { params: { page, size } })
  return response.data
}

export async function getRoom(id: string) {
  const response = await api.get<Room>(`/rooms/${id}`)
  return response.data
}

export async function createBooking(roomId: string, attendees: number) {
  const response = await api.post<Booking>(`/rooms/${roomId}/bookings`, { attendees })
  return response.data
}

